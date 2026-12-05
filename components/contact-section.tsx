"use client"

import { useMemo, useState } from "react"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"
import type { ContactCopy } from "@/lib/landing-dictionaries"

type ContactFormValues = {
  fullName: string
  email: string
  company?: string
  message: string
}

export function ContactSection({ copy }: { copy: ContactCopy }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const contactSchema = useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(2, copy.validationName),
        email: z.string().trim().email(copy.validationEmail),
        company: z.string().trim().optional(),
        message: z.string().trim().min(10, copy.validationMessage),
      }),
    [copy.validationEmail, copy.validationMessage, copy.validationName],
  )

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      message: "",
    },
  })

  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true)
    setSubmitted(false)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      })

      if (!res.ok) {
        const text = await res.text().catch(() => "")
        throw new Error(text || `Error ${res.status}`)
      }

      setSubmitted(true)
      toast({
        title: copy.toastSuccessTitle,
        description: copy.toastSuccessDescription,
      })
      form.reset()
    } catch {
      toast({
        title: copy.toastErrorTitle,
        description: copy.toastErrorFallback,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contacto" className="border-t border-border px-6 py-20 sm:py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.description}
          </p>

          <dl className="editorial-rule mt-10 divide-y divide-border border-y border-border">
            <div className="py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {copy.directLabel}
              </dt>
              <dd className="mt-1.5 text-sm text-foreground">{copy.responseSla}</dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {copy.emailLabel}
              </dt>
              <dd className="mt-1.5">
                <a
                  href={`mailto:${copy.emailValue}`}
                  className="inline-flex items-center gap-1 font-mono text-sm text-foreground underline-offset-4 hover:underline"
                >
                  {copy.emailValue}
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {copy.locationLabel}
              </dt>
              <dd className="mt-1.5 text-sm text-foreground">{copy.locationValue}</dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {copy.scheduleLabel}
              </dt>
              <dd className="mt-1.5 text-sm text-foreground">{copy.scheduleValue}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="editorial-rule border border-border bg-card p-6 sm:p-8">
            {submitted ? (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 border border-border bg-secondary/60 px-4 py-3 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
                <div>
                  <p className="font-medium">{copy.toastSuccessTitle}</p>
                  <p className="mt-0.5 text-muted-foreground">{copy.toastSuccessDescription}</p>
                </div>
              </div>
            ) : null}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          {copy.nameLabel}
                        </FormLabel>
                        <FormControl>
                          <Input
                            autoComplete="name"
                            placeholder={copy.namePlaceholder}
                            className="rounded-sm border-input bg-background"
                            {...field}
                          />
                        </FormControl>
                        {fieldState.error ? (
                          <div className="flex items-center gap-1.5 text-xs text-destructive">
                            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                            <FormMessage />
                          </div>
                        ) : null}
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          {copy.emailFieldLabel}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            autoComplete="email"
                            placeholder={copy.emailFieldPlaceholder}
                            className="rounded-sm border-input bg-background"
                            {...field}
                          />
                        </FormControl>
                        {fieldState.error ? (
                          <div className="flex items-center gap-1.5 text-xs text-destructive">
                            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                            <FormMessage />
                          </div>
                        ) : null}
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        {copy.companyLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="organization"
                          placeholder={copy.companyPlaceholder}
                          className="rounded-sm border-input bg-background"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        {copy.messageLabel}
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder={copy.messagePlaceholder}
                          className="rounded-sm border-input bg-background"
                          {...field}
                        />
                      </FormControl>
                      {fieldState.error ? (
                        <div className="flex items-center gap-1.5 text-xs text-destructive">
                          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                          <FormMessage />
                        </div>
                      ) : null}
                    </FormItem>
                  )}
                />

                <div className="pt-1">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full rounded-sm sm:w-auto sm:px-8"
                  >
                    {isSubmitting ? copy.submitLoading : copy.submitIdle}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  )
}
