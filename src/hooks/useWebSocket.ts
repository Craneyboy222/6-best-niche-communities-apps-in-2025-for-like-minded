import { useEffect, useRef, useState } from 'react';

export const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const socket = useRef<WebSocket | null>(null);

  useEffect(() => {
    socket.current = new WebSocket(url);

    socket.current.onmessage = (event) => {
      setMessage(event.data);
    };

    return () => {
      if (socket.current) {
        socket.current.close();
      }
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (socket.current && socket.current.readyState === WebSocket.OPEN) {
      socket.current.send(msg);
    }
  };

  return { message, sendMessage };
};