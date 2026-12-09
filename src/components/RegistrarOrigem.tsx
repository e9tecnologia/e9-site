"use client";

import { useEffect } from "react";
import { registrarOrigem } from "@/lib/origem";

export default function RegistrarOrigem() {
  useEffect(registrarOrigem, []);
  return null;
}
