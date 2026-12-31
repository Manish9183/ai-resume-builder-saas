"use client";
import { createElement as h } from "react";
import usePremiumModal from "@/hooks/usePremiumModal";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
export default function PremiumModal() { const { open, setOpen } = usePremiumModal(); return h(Dialog, { open, onOpenChange: setOpen }, h(DialogContent, null, h(DialogHeader, null, h(DialogTitle, null, "Free demo"), h(DialogDescription, null, "This demo supports up to 3 resumes. Payments are disabled.")))); }
