import { useEffect } from "react";
import { useNamespacesMapping } from "./useNamespacesMapping";

export const manager = new WebSocket(
  process.env.REACT_APP_WS_SERVER_GO as string
);

export interface Message {
  namespace: string;
  endpoint: string;
  body: object;
  error?: object;
}

export const useSendData = () => {
  if (manager.readyState !== manager.OPEN) {
    console.error("Socket not ready");
    return (data: Message) => {};
  }
  return (data: Message) => {
    manager.send(JSON.stringify(data));
  };
};

export const useSockets = () => {
  const mapping = useNamespacesMapping();

  return useEffect(() => {
    manager.onopen = () => {
      console.log("connected to go backend");
      manager.send(
        JSON.stringify({
          namespace: "car",
          endpoint: "list",
          body: {},
        })
      );
      manager.send(
        JSON.stringify({
          namespace: "session",
          endpoint: "list",
          body: {},
        })
      );
    };

    manager.onmessage = (message) => {
      if (!message) {
        console.log("invalid message", message);
        return;
      }
      let data: Message = JSON.parse(message.data);

      const namespace = data.namespace as keyof typeof mapping;
      if (!mapping[namespace]) {
        console.error("Unknown namespace", message.data.namespace);
        return;
      }
      const handle = mapping[namespace];

      handle(data);
    };

    // return manager.close;
    // We only want to run this once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
