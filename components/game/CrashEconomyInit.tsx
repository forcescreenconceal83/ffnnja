// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"use client";

import { useLayoutEffect } from "react";
import { setCrashEconomy } from "@/lib/game/crashStore";

export function CrashEconomyInit({
  realMoney,
  balanceMinor,
}: {
  realMoney: boolean;
  balanceMinor: number;
}) {
  useLayoutEffect(() => {
    setCrashEconomy(realMoney ? "real" : "practice", balanceMinor);
  }, [realMoney, balanceMinor]);

  return null;
}
