"use client";

import { ArrowLeft, CarFront, Check, MessageCircle, Minus, Plus, ShoppingBag, UtensilsCrossed, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import { SceneIndex } from "@/components/film/SceneTrack";
import { menuIcons } from "@/components/ui/icons";
import { DemoTag } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { MenuCard } from "@/components/menu/MenuCard";
import { business } from "@/data/business";
import { featuredMenu, MENU_IS_DEMO } from "@/data/menu";
import { CART_MAX_QTY, useCart } from "@/lib/cart-store";
import { cn, formatPrice } from "@/lib/format";
import { buildOrderMessage, validateCustomer, whatsappUrl, type OrderType } from "@/lib/whatsapp";

const orderTypes: Array<{ value: OrderType; label: string; note: string; Icon: typeof CarFront }> = [
  { value: "Dine-in", label: "Dine-in", note: "Sit and relax", Icon: UtensilsCrossed },
  { value: "Drive-through", label: "Drive-through", note: "Collect from the car", Icon: CarFront },
];

function Steps({ current }: { current: 1 | 2 | 3 }) {
  const steps = ["Pick items", "Your details", "Send on WhatsApp"];
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm" aria-label="Order progress">
      {steps.map((s, i) => {
        const n = i + 1;
        const state = n < current ? "done" : n === current ? "current" : "todo";
        return (
          <li key={s} className="flex items-center gap-2" aria-current={state === "current" ? "step" : undefined}>
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full text-xs font-semibold",
                state === "done" && "bg-leaf-600 text-white",
                state === "current" && "bg-navy-800 text-white",
                state === "todo" && "bg-white text-ink-400 ring-1 ring-inset ring-ink-900/15",
              )}
            >
              {state === "done" ? <Check className="size-3.5" aria-hidden="true" /> : n}
            </span>
            <span className={cn("font-medium", state === "todo" ? "text-ink-400" : "text-navy-900")}>{s}</span>
            {n < steps.length && <span aria-hidden="true" className="mx-1 hidden h-px w-8 bg-ink-900/15 sm:block" />}
          </li>
        );
      })}
    </ol>
  );
}

export function OrderClient() {
  const cart = useCart();
  const formId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState<OrderType>("Dine-in");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Partial<Record<"name" | "phone", string>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const lines = cart.lines.map((l) => ({ name: l.item.name, qty: l.qty, lineTotal: l.lineTotal }));
  const message = useMemo(
    () => buildOrderMessage(lines, cart.total, { name: name || "—", phone: phone || "—", orderType, note }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cart.lines, cart.total, name, phone, orderType, note],
  );

  const step: 1 | 2 | 3 = sentUrl ? 3 : cart.count > 0 ? 2 : 1;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateCustomer({ name, phone, orderType, note });
    setErrors(found);
    if (found.name) return nameRef.current?.focus();
    if (found.phone) return phoneRef.current?.focus();
    if (cart.count === 0) return;

    const url = whatsappUrl(buildOrderMessage(lines, cart.total, { name, phone, orderType, note }));
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setSentUrl(url);
  }

  return (
    <>
      <section className="relative overflow-hidden bg-cream-100 pb-12 pt-28 sm:pb-14 sm:pt-32">
        <p aria-hidden="true" className="poster pointer-events-none absolute -bottom-[0.14em] right-[-0.03em] select-none text-[clamp(8rem,30vw,28rem)] leading-none text-sand-300/45">
          {String(cart.count).padStart(2, "0")}
        </p>
        <div className="container-hn relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SceneIndex label="Build your break" className="text-sand-700" />
            <Link href="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-colors hover:text-navy-600">
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to menu
            </Link>
          </div>
          <h1 className="poster mt-5 text-[clamp(3.75rem,10vw,9rem)] text-navy-900">Your order.</h1>
          <p className="mt-4 max-w-xl text-lg text-ink-700">Review your items, add your name and number, and send the order straight to Highway Nest on WhatsApp.</p>
          <div className="mt-8">
            <Steps current={step} />
          </div>
        </div>
      </section>

      <section className="bg-cream-50 pb-32 pt-10 sm:pt-14">
        <div className="container-hn">
            {sentUrl ? (
              <div className="mx-auto max-w-xl rounded-[28px] bg-white p-8 text-center shadow-lift ring-1 ring-ink-900/[0.06] sm:p-12" role="status">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-leaf-50 text-leaf-700 ring-1 ring-leaf-700/15">
                  <MessageCircle className="size-7" aria-hidden="true" />
                </span>
                <h2 className="poster mt-6 text-5xl text-navy-900">Almost there.</h2>
                <p className="mt-3 text-ink-500">
                  WhatsApp has opened with your order ready to go. <strong className="text-ink-900">Tap send in WhatsApp</strong> to place it — Highway Nest
                  will confirm your order there.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <ButtonLink href={sentUrl} variant="whatsapp" size="lg">
                    <MessageCircle className="size-4" aria-hidden="true" /> Open WhatsApp again
                  </ButtonLink>
                  <Button variant="outline" size="lg" onClick={() => setSentUrl(null)}>
                    Edit order
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    cart.clear();
                    setSentUrl(null);
                  }}
                  className="mt-6 text-sm font-semibold text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline"
                >
                  Done — clear my order
                </button>
              </div>
            ) : cart.count === 0 ? (
              <div>
                <div className="mx-auto max-w-xl rounded-[28px] bg-white p-8 text-center ring-1 ring-ink-900/[0.06] sm:p-12">
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-cream-100 text-navy-800">
                    <ShoppingBag className="size-7" aria-hidden="true" />
                  </span>
                  <h2 className="poster mt-6 text-5xl text-navy-900">Your order is empty.</h2>
                  <p className="mt-3 text-ink-500">Add coffee, chai or a snack from the menu — or start with a quick pick below.</p>
                  <ButtonLink href="/menu" variant="primary" size="lg" className="mt-8">
                    Browse the menu
                  </ButtonLink>
                </div>
                <h3 className="poster mt-20 text-4xl text-navy-900">Quick picks</h3>
                <ul className="mt-4 grid gap-x-12 divide-y divide-navy-900/10 border-y border-navy-900/10 lg:grid-cols-3 lg:divide-y-0">
                  {featuredMenu.slice(0, 3).map((item) => (
                    <li key={item.id}>
                      <MenuCard item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="grid items-start gap-8 lg:grid-cols-12">
                {/* Cart */}
                <div className="rounded-[28px] bg-white shadow-card ring-1 ring-ink-900/[0.07] lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-ink-900/[0.07] px-5 py-4 sm:px-7">
                    <h2 className="poster text-3xl text-navy-900">
                      Items <span className="text-ink-400">({cart.count})</span>
                    </h2>
                    <button type="button" onClick={cart.clear} className="text-sm font-semibold text-ink-500 hover:text-red-700">
                      Clear order
                    </button>
                  </div>
                  <div className="hidden grid-cols-12 gap-4 px-7 pt-4 text-xs font-medium text-ink-400 sm:grid" aria-hidden="true">
                    <span className="col-span-5">Item</span>
                    <span className="col-span-3 text-center">Quantity</span>
                    <span className="col-span-2 text-right">Price</span>
                    <span className="col-span-2 text-right">Total</span>
                  </div>
                  <ul className="divide-y divide-ink-900/[0.07]">
                      {cart.lines.map(({ item, qty, lineTotal }) => {
                        const Icon = menuIcons[item.icon];
                        return (
                          <li key={item.id}>
                            <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-5 py-4 sm:grid-cols-12 sm:px-7">
                              <div className="flex min-w-0 items-center gap-3 sm:col-span-5">
                                <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-navy-50 text-navy-700">
                                  {item.image ? (
                                    <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
                                  ) : (
                                    <Icon className="size-5" aria-hidden="true" />
                                  )}
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate font-display font-semibold text-navy-900">{item.name}</span>
                                  <span className="block text-sm text-ink-500 sm:hidden">{formatPrice(item.price)} each</span>
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => cart.remove(item.id)}
                                aria-label={`Remove ${item.name} from order`}
                                className="grid size-9 place-items-center rounded-full text-ink-400 hover:bg-ink-900/5 hover:text-ink-900 sm:hidden"
                              >
                                <X className="size-4" aria-hidden="true" />
                              </button>

                              <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-3 sm:justify-center">
                                <div className="inline-flex items-center rounded-full bg-navy-50 p-1 ring-1 ring-inset ring-navy-800/10" role="group" aria-label={`${item.name} quantity`}>
                                  <button type="button" onClick={() => cart.setQty(item.id, qty - 1)} aria-label={`Decrease ${item.name}`} className="grid size-9 place-items-center rounded-full hover:bg-white">
                                    <Minus className="size-4" aria-hidden="true" />
                                  </button>
                                  <span className="min-w-8 text-center font-semibold tabular-nums" aria-live="polite">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => cart.add(item.id)}
                                    disabled={qty >= CART_MAX_QTY}
                                    aria-label={`Increase ${item.name}`}
                                    className="grid size-9 place-items-center rounded-full hover:bg-white disabled:opacity-40"
                                  >
                                    <Plus className="size-4" aria-hidden="true" />
                                  </button>
                                </div>
                                <span className="font-display text-lg font-semibold tabular-nums text-navy-900 sm:hidden">{formatPrice(lineTotal)}</span>
                              </div>
                              <span className="hidden text-right tabular-nums text-ink-500 sm:col-span-2 sm:block">{formatPrice(item.price)}</span>
                              <span className="hidden items-center justify-end gap-2 sm:col-span-2 sm:flex">
                                <span className="font-display font-semibold tabular-nums text-navy-900">{formatPrice(lineTotal)}</span>
                                <button
                                  type="button"
                                  onClick={() => cart.remove(item.id)}
                                  aria-label={`Remove ${item.name} from order`}
                                  className="grid size-8 place-items-center rounded-full text-ink-400 hover:bg-ink-900/5 hover:text-ink-900"
                                >
                                  <X className="size-4" aria-hidden="true" />
                                </button>
                              </span>
                            </div>
                          </li>
                        );
                      })}
                  </ul>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/[0.07] px-5 py-4 sm:px-7">
                    <Link href="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-600">
                      <Plus className="size-4" aria-hidden="true" /> Add more items
                    </Link>
                    <p className="text-sm text-ink-500">
                      Subtotal <span className="ml-2 font-display text-base font-semibold tabular-nums text-navy-900">{formatPrice(cart.subtotal)}</span>
                    </p>
                  </div>
                </div>

                {/* Details + summary */}
                <form noValidate onSubmit={onSubmit} aria-labelledby={`${formId}-title`} className="rounded-[28px] bg-white p-5 shadow-lift ring-1 ring-ink-900/[0.07] sm:p-7 lg:sticky lg:top-28 lg:col-span-5">
                  <h2 id={`${formId}-title`} className="poster text-3xl text-navy-900">
                    Your details
                  </h2>

                  <div className="mt-5 flex flex-col gap-4">
                    <div>
                      <label htmlFor={`${formId}-name`} className="text-sm font-semibold text-ink-700">
                        Name
                      </label>
                      <input
                        ref={nameRef}
                        id={`${formId}-name`}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        maxLength={60}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                        className={cn(
                          "mt-1.5 h-12 w-full rounded-2xl bg-cream-50 px-4 text-ink-900 ring-1 ring-inset placeholder:text-ink-400 focus:outline-none focus:ring-2",
                          errors.name ? "ring-red-600 focus:ring-red-600" : "ring-ink-900/10 focus:ring-navy-600",
                        )}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p id={`${formId}-name-err`} className="mt-1.5 text-sm text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor={`${formId}-phone`} className="text-sm font-semibold text-ink-700">
                        Mobile number
                      </label>
                      <div className="relative mt-1.5">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-500">+91</span>
                        <input
                          ref={phoneRef}
                          id={`${formId}-phone`}
                          type="tel"
                          inputMode="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          autoComplete="tel-national"
                          maxLength={16}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
                          className={cn(
                            "h-12 w-full rounded-2xl bg-cream-50 pl-14 pr-4 tabular-nums text-ink-900 ring-1 ring-inset placeholder:text-ink-400 focus:outline-none focus:ring-2",
                            errors.phone ? "ring-red-600 focus:ring-red-600" : "ring-ink-900/10 focus:ring-navy-600",
                          )}
                          placeholder="98765 43210"
                        />
                      </div>
                      {errors.phone && (
                        <p id={`${formId}-phone-err`} className="mt-1.5 text-sm text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <fieldset>
                      <legend className="text-sm font-semibold text-ink-700">How are you stopping?</legend>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        {orderTypes.map(({ value, label, note: hint, Icon }) => (
                          <label
                            key={value}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-2xl p-3 ring-1 ring-inset transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-600",
                              orderType === value ? "bg-navy-800 text-white ring-navy-800" : "bg-cream-50 text-ink-700 ring-ink-900/10 hover:ring-navy-800/40",
                            )}
                          >
                            <input type="radio" name="orderType" value={value} checked={orderType === value} onChange={() => setOrderType(value)} className="sr-only" />
                            <Icon className="size-5 shrink-0" aria-hidden="true" />
                            <span className="leading-tight">
                              <span className="block font-display text-sm font-semibold">{label}</span>
                              <span className={cn("text-xs", orderType === value ? "text-white/70" : "text-ink-500")}>{hint}</span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div>
                      <label htmlFor={`${formId}-note`} className="text-sm font-semibold text-ink-700">
                        Note <span className="font-normal text-ink-400">(optional)</span>
                      </label>
                      <textarea
                        id={`${formId}-note`}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        maxLength={200}
                        rows={2}
                        className="mt-1.5 w-full resize-none rounded-2xl bg-cream-50 px-4 py-3 text-ink-900 ring-1 ring-inset ring-ink-900/10 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-navy-600"
                        placeholder="Less sugar, extra hot, arriving in 20 min…"
                      />
                    </div>
                  </div>

                  <dl className="mt-6 space-y-2 border-t border-dashed border-ink-900/15 pt-5">
                    <div className="flex justify-between text-ink-500">
                      <dt>Subtotal</dt>
                      <dd className="tabular-nums">{formatPrice(cart.subtotal)}</dd>
                    </div>
                    <div className="flex items-end justify-between">
                      <dt className="font-display font-semibold text-navy-900">Total</dt>
                      <dd className="poster flex items-center gap-2 text-5xl leading-none tabular-nums text-navy-900">
                        {formatPrice(cart.total)}
                        {MENU_IS_DEMO && <DemoTag />}
                      </dd>
                    </div>
                  </dl>

                  <Button type="submit" variant="whatsapp" size="lg" className="mt-6 w-full">
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Order on WhatsApp
                  </Button>
                  <p className="mt-3 text-center text-xs leading-relaxed text-ink-500">
                    Opens WhatsApp with your order pre-filled{business.contact.whatsapp ? " for Highway Nest" : ""}. No payment is taken here — your order and final
                    bill are confirmed on WhatsApp.
                  </p>

                  <details className="group mt-5 rounded-2xl bg-cream-50 p-4 text-sm ring-1 ring-inset ring-ink-900/[0.06]">
                    <summary className="cursor-pointer list-none font-semibold text-ink-700 marker:hidden">
                      <span className="group-open:hidden">Preview message</span>
                      <span className="hidden group-open:inline">Hide preview</span>
                    </summary>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-ink-700">{message}</pre>
                  </details>
                </form>
              </div>
            )}
        </div>
      </section>
    </>
  );
}
