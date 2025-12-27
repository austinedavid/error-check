"use client";

import { useEffect, useState } from "react";

interface IStreams {
  message: string;
  time: string;
}
const Stream = () => {
  const [streams, setStreams] = useState<IStreams[]>([]);
  useEffect(() => {
    const streamableText = new EventSource("http://localhost:4000");
    streamableText.onmessage = (event) => {
      if (event.data === "[DONE]") {
        const endMessage: IStreams = {
          message: "connection clossed",
          time: new Date().toString(),
        };
        setStreams((prevs) => [...prevs, endMessage]);
        streamableText.close();
      } else {
        console.log(event);
        console.log(event.data);
        const parsedData = JSON.parse(event.data) as IStreams;
        console.log(parsedData);
        // setStreams((prevValue) => prevValue.concat(" ", event.data));
        // console.log(event.data);
        setStreams((prev) => [...prev, parsedData]);
      }
    };
    streamableText.onerror = (error) => {
      console.log(error);
    };
    return () => {
      streamableText.close();
    };
  }, []);
  const handleStream = () => {};
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div>
        <div>
          {streams.map((item, key) => (
            <div style={{ display: "flex", gap: 10 }} key={key}>
              <p>{new Date(item.time).toLocaleTimeString()}</p>
              <p>{item.message}</p>
            </div>
          ))}
        </div>
        <button onClick={handleStream} style={{}}>
          Stream Text
        </button>
      </div>
    </div>
  );
};

export default Stream;
