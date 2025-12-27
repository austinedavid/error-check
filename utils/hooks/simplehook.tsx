"use client";

import { useState } from "react";

export const useStrings = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const makeSubString = (value: string, num: number) => {
    if (value.length > num) {
      const subString = value.substring(0, num);
      return `${subString}...`;
    }
    return value;
  };

  const copyLink = (value: string) => {
    setCopied(true);
    window.navigator.clipboard.writeText(value);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return { makeSubString, copyLink, copied };
};
