"use client";

import { ArrowUpRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EnrollModalButtonProps {
  courseId: string;
  courseTitle: string;
  enrollmentUrl?: string | null;
}

export function EnrollModalButton({
  courseId,
  courseTitle,
  enrollmentUrl,
}: EnrollModalButtonProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setErrorMsg(null);
      if (submitted) {
        setSubmitted(false);
        setName("");
        setEmail("");
        setPhone("");
      }
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        const message = data.error || "Could not submit your enrollment request.";
        setErrorMsg(message);
        toast.error(message);
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      toast.success("Enrollment request sent successfully!");
    } catch {
      setErrorMsg("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Button
        type="button"
        size="lg"
        className="w-full"
        onClick={() => setOpen(true)}
      >
        Enroll Here
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-md p-5 sm:p-6">
          {submitted ? (
            <div className="space-y-4 py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900">
                  Request Received!
                </h3>
                <p className="text-sm text-slate-600">
                  Thank you, <span className="font-semibold text-slate-900">{name}</span>. Your enrollment request for{" "}
                  <span className="font-semibold text-slate-900">{courseTitle}</span> has been submitted. Our team will contact you shortly.
                </p>
              </div>
              <div className="flex flex-col gap-2 pt-2">
                {enrollmentUrl && (
                  <Button asChild size="lg" className="w-full">
                    <a
                      href={enrollmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Continue to Registration Page
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                <Button
                  type="button"
                  variant={enrollmentUrl ? "outline" : "default"}
                  className="w-full"
                  onClick={() => handleOpenChange(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Enroll Here</DialogTitle>
                <DialogDescription>
                  Fill in your details to enroll in{" "}
                  <span className="font-semibold text-slate-800">{courseTitle}</span>.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-2 space-y-4">
                {errorMsg && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="enroll-name">
                    Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="enroll-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className="text-base sm:text-sm"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enroll-email">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="enroll-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="text-base sm:text-sm"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enroll-phone">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="enroll-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    autoComplete="tel"
                    className="text-base sm:text-sm"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send
                    </>
                  )}
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
