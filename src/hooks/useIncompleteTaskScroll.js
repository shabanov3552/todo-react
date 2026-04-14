import { useRef } from "react";

const useIncomoleteTaskScroll = (tasks) => {
   const firstIncompleteTaskRef = useRef(null);
   const firtsIncompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id;

   return {
      firstIncompleteTaskRef,
      firtsIncompleteTaskId,
   }
}

export default useIncomoleteTaskScroll;
