import redis
import psycopg2
import datetime

#connection à redis 
REDIS_HOST = "127.0.0.3"
REDIS_PORT = 6379

r = redis.Redis(
    host=REDIS_HOST,
    port=REDIS_PORT,
    decode_responses=True
)

#connection à postgresql
conn = psycopg2.connect(database="blastcache", user="admin", password="secret", host="localhost", port="5431")

cursor = conn.cursor()

cursor.execute("""
    CREATE TABLE IF NOT EXISTS stream_backlog (
        event_id SERIAL PRIMARY KEY,
        stream_name VARCHAR(255) NOT NULL,
        total  INTEGER,
        backlog INTEGER,
        captured_at TIMESTAMP DEFAULT NOW()
    )
""")
conn.commit()

streams = r.zrange("BLASTCACHE_STREAMS_ZSET", 0, -1)

for stream_name in streams:

    last_key = f"stream.{stream_name}.last"

    last_id = r.get(last_key)

    if not last_id:
        print(f"{stream_name}: aucun dernier ID traité")
        continue

    try:
        total_events = r.xlen(stream_name)

        remaining_events = r.xrange(
            stream_name,
            min=f"({last_id}",
            max="+"
        )

        backlog = r.xlen(remaining_events)

        cursor.execute("""
            INSERT INTO backlog (stream_name, total, backlog) VALUES (%s, %s, %s)
        """, (stream_name, total_events, backlog))
        conn.commit()

        print(
            f"{stream_name} -> "
            f"total={total_events} "
            f"backlog={backlog}"
        )

    except Exception as e:
        print(f"Erreur sur {stream_name}: {e}")


conn.commit()
cursor.close()
conn.close()