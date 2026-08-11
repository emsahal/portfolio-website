"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "success" | "error";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [message, setMessage] = React.useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const body = String(data.get("message") ?? "");

    setStatus("sending");

    try {
      if (API_URL) {
        const res = await fetch(`${API_URL}/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message: body }),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("success");
        setMessage("Thanks — your message is on its way. I'll get back to you soon.");
        form.reset();
      } else {
        const subject = encodeURIComponent(`Project inquiry from ${name}`);
        const mailBody = encodeURIComponent(`${body}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${mailBody}`;
        setStatus("success");
        setMessage("Your email client should have opened — hit send there.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please email me directly instead.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="What are you building?"
          className="min-h-[140px]"
          required
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          <Send className="size-4" />
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <span aria-live="polite" className="text-sm text-muted">
          {message}
        </span>
      </div>
    </form>
  );
}