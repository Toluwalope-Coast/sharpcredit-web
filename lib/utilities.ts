import { useRouter, NextRouter } from "next/navigation";

export const gotoReplace = (url: string, router: NextRouter): void => {
  router.replace(url);
};

export const gotoPush = (url: string, router: NextRouter): void => {
  router.push(url);
};
