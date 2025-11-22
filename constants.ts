
import { LogEntry } from './types';

export const MOCK_AGENTS = [
  { id: 'ag-1', name: 'usr-456-prod-east', status: 'online', lastHeartbeat: '2s ago', region: 'us-east-1', database: 'postgres-prod-01' },
  { id: 'ag-2', name: 'usr-789-staging-west', status: 'busy', lastHeartbeat: '150ms ago', region: 'us-west-2', database: 'postgres-staging' },
  { id: 'ag-3', name: 'usr-101-dev-local', status: 'offline', lastHeartbeat: '2h ago', region: 'eu-central-1', database: 'postgres-dev' },
];

export const MOCK_LOGS: LogEntry[] = [
  { id: 'log-1', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), level: 'info', message: 'Agent usr-456-prod-east connected', agentId: 'usr-456-prod-east', user: 'System' },
  { id: 'log-2', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), level: 'success', message: 'Query executed: SELECT * FROM users LIMIT 10', agentId: 'usr-456-prod-east', user: 'admin@company.com' },
  { id: 'log-3', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), level: 'warn', message: 'High latency detected (>500ms)', agentId: 'usr-789-staging-west', user: 'System' },
  { id: 'log-4', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), level: 'error', message: 'Failed to connect to upstream database', agentId: 'usr-101-dev-local', user: 'System' },
  { id: 'log-5', timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(), level: 'info', message: 'Agent handshake successful', agentId: 'usr-789-staging-west', user: 'System' },
];

export const PYTHON_AGENT_SCRIPT = `import os
import json
import time
import uuid
import websocket
import psycopg2
from datetime import datetime

# Configuration
WSS_ENDPOINT = os.environ.get('WSS_ENDPOINT', 'wss://api.dbteammate.io/ws/tunnel')
PG_CONN_STRING = os.environ.get('PG_CONN_STRING')
AGENT_ID = os.environ.get('AGENT_ID')
AUTH_TOKEN = os.environ.get('AUTH_TOKEN')

def log(level, message):
    timestamp = datetime.now().isoformat()
    print(f"[{timestamp}] [{level}] {message}")

def get_db_connection():
    try:
        conn = psycopg2.connect(PG_CONN_STRING)
        return conn
    except Exception as e:
        log("ERROR", f"Failed to connect to database: {e}")
        raise

def on_message(ws, message):
    try:
        data = json.loads(message)
        msg_type = data.get('type')
        
        log("INFO", f"Received message: {msg_type}")

        if msg_type == 'HANDSHAKE_INIT':
            # Respond to handshake
            ack = {
                "type": "HANDSHAKE_ACK",
                "agent_id": AGENT_ID,
                "status": "ready"
            }
            ws.send(json.dumps(ack))
            log("INFO", "Sent HANDSHAKE_ACK")

        elif msg_type == 'TUNNEL_PING':
            # Keepalive
            pong = {"type": "TUNNEL_PONG"}
            ws.send(json.dumps(pong))
            log("DEBUG", "Sent TUNNEL_PONG")

        elif msg_type == 'EXECUTE_SQL':
            query_id = data.get('query_id')
            sql = data.get('sql')
            
            log("INFO", f"Executing query {query_id}")
            
            conn = None
            try:
                conn = get_db_connection()
                cursor = conn.cursor()
                
                cursor.execute(sql)
                
                # Check if it's a SELECT
                if cursor.description:
                    columns = [desc[0] for desc in cursor.description]
                    rows = cursor.fetchall()
                    # Convert dates/decimals to strings for JSON serialization if needed
                    # For simplicity, we assume basic types or handled by serializer
                    result_data = [dict(zip(columns, row)) for row in rows]
                    
                    response = {
                        "type": "QUERY_RESULT",
                        "query_id": query_id,
                        "status": "success",
                        "data": result_data
                    }
                else:
                    # INSERT/UPDATE/DELETE
                    conn.commit()
                    response = {
                        "type": "QUERY_RESULT",
                        "query_id": query_id,
                        "status": "success",
                        "affected_rows": cursor.rowcount
                    }
                    
            except Exception as e:
                log("ERROR", f"Query execution failed: {e}")
                if conn:
                    conn.rollback()
                response = {
                    "type": "QUERY_RESULT",
                    "query_id": query_id,
                    "status": "error",
                    "error": str(e)
                }
            finally:
                if conn:
                    conn.close()
            
            # Send result back
            # Note: In production, handle large payloads with chunking
            ws.send(json.dumps(response, default=str))
            log("INFO", f"Sent QUERY_RESULT for {query_id}")

    except Exception as e:
        log("ERROR", f"Error processing message: {e}")

def on_error(ws, error):
    log("ERROR", f"WebSocket error: {error}")

def on_close(ws, close_status_code, close_msg):
    log("WARN", "WebSocket connection closed")

def on_open(ws):
    log("INFO", "Connected to WebSocket gateway")
    # Immediately send auth if protocol requires client-first, 
    # but protocol spec says server sends HANDSHAKE_INIT first.
    # We wait for HANDSHAKE_INIT.

def run_agent():
    if not all([PG_CONN_STRING, AGENT_ID, AUTH_TOKEN]):
        log("CRITICAL", "Missing required environment variables")
        return

    while True:
        try:
            # Headers for initial auth handshake if supported by WSS gateway
            headers = {
                "Authorization": f"Bearer {AUTH_TOKEN}",
                "X-Agent-ID": AGENT_ID
            }
            
            ws = websocket.WebSocketApp(
                WSS_ENDPOINT,
                header=headers,
                on_open=on_open,
                on_message=on_message,
                on_error=on_error,
                on_close=on_close
            )
            
            ws.run_forever()
        except Exception as e:
            log("CRITICAL", f"Agent crashed: {e}")
        
        log("INFO", "Reconnecting in 5 seconds...")
        time.sleep(5)

if __name__ == "__main__":
    run_agent()
`;
