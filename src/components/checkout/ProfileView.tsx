"use client";
import { CalendarCheck, ChevronRight, Cpu, CreditCard, HelpCircle, Info, LogOut, MapPin, Star, Ticket, Wallet } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Skeleton } from "@/components/ui/bits";
import { Modal } from "@/components/ui/Modal";
import { useAuth } from "@/store/auth";
import { toast, useUI } from "@/store/ui";

const ROWS = [
  { label: "My bookings", href: "/bookings", Icon: CalendarCheck },
  { label: "Native devices", href: "/profile/native-devices", Icon: Cpu },
  { label: "Help centre", href: "/profile/help", Icon: HelpCircle },
  { label: "Saved addresses", href: "/profile/addresses", Icon: MapPin },
  { label: "Manage payment methods", href: "/profile/payments", Icon: CreditCard },
  { label: "My plans", href: "/profile/plans", Icon: Ticket },
  { label: "Wallet", href: "/profile/wallet", Icon: Wallet },
  { label: "Ratings", href: "/profile/ratings", Icon: Star },
  { label: "About FixIn", href: "/about", Icon: Info },
];

function Row({ label, href, Icon }: (typeof ROWS)[number]) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-4 border-b border-line px-1 py-4 transition hover:bg-tile">
        <Icon className="h-5 w-5 text-muted" />
        <span className="flex-1 text-sm font-medium">{label}</span>
        <ChevronRight className="h-4 w-4 text-muted" />
      </Link>
    </li>
  );
}

export function ProfileView() {
  const { user, logout, setName } = useAuth();
  const { hydrated, openModal } = useUI();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  return (
    <>
      <Header variant="simple" back />
      <main id="main" className="container-page max-w-[640px] py-8 pb-28">
        {!hydrated ? (
          <div className="space-y-4" aria-busy="true">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : !user ? (
          <>
            <h1 className="text-3xl font-bold">Profile</h1>
            <Link href="/auth?redirect=/profile" className="btn-primary mt-6 w-full !py-3.5">
              Log in or sign up
            </Link>
            <ul className="mt-6">
              <Row {...ROWS[ROWS.length - 1]} />
            </ul>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-4 rounded-card bg-tile p-5">
              <div className="min-w-0">
                <h1 className="truncate text-2xl font-bold">{user.name || "FixIn user"}</h1>
                <p className="mt-0.5 text-sm text-muted">
                  {user.countryCode} {user.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDraft(user.name);
                  setEditing(true);
                }}
                className="btn-outline !py-2"
              >
                Edit
              </button>
            </div>
            <ul className="mt-4">
              {ROWS.map((r) => (
                <Row key={r.label} {...r} />
              ))}
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      type: "confirm",
                      title: "Log out?",
                      text: "You will need your phone number to log in again.",
                      confirmLabel: "Logout",
                      danger: true,
                      onConfirm: () => {
                        logout();
                        toast("Logged out");
                      },
                    })
                  }
                  className="flex w-full items-center gap-4 px-1 py-4 text-left text-sm font-medium text-danger transition hover:bg-tile"
                >
                  <LogOut className="h-5 w-5" /> Logout
                </button>
              </li>
            </ul>
          </>
        )}
      </main>

      <Modal open={editing} onClose={() => setEditing(false)} label="Edit profile" width="max-w-[420px]">
        <form
          className="p-6"
          onSubmit={(e) => {
            e.preventDefault();
            setName(draft.trim());
            setEditing(false);
            toast("Profile updated");
          }}
        >
          <h2 className="text-xl font-bold">Edit profile</h2>
          <label className="mt-5 block text-sm font-medium">
            Name
            <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} className="mt-1.5 h-11 w-full rounded-btn border border-line px-3 font-normal outline-none focus:border-primary" />
          </label>
          <button type="submit" disabled={draft.trim().length < 2} className="btn-primary mt-5 w-full">
            Save
          </button>
        </form>
      </Modal>
    </>
  );
}
