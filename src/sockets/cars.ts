import { carList } from "state/car/carSlice";
import { Message } from "./sockets";
import { carsValidation } from "validation/car";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

const useHandleList = () => {
  const dispatch = useDispatch();
  return useCallback(
    (body: any) => {
      if (!body) return;
      let cars = carsValidation(body);
      dispatch(carList(cars));
    },
    [dispatch]
  );
};

export const useGetCarNamespace = () => {
  const list = useHandleList();
  return useCallback(
    (m: Message) => {
      switch (m.endpoint) {
        case "list":
          list(m.body);
          break;
        default:
          console.error("[Car] unknown endpoint: ", m.endpoint);
      }
    },
    [list]
  );
};
