import { Bell, X, Sparkles } from "lucide-react";
import React from "react";
const notifications = [
  {
    id: 1,
    title: "New Message",
    description: "John Smith sent you a message",
    time: "2m ago",
  },
  {
    id: 2,
    title: "Game Update",
    description: "A new version is available",
    time: "15m ago",
  },
  {
    id: 3,
    title: "Friend Request",
    description: "Kate Moore sent you a friend request",
    time: "1h ago",
  },
  {
    id: 4,
    title: "Achievement Unlocked",
    description: "You reached level 20",
    time: "3h ago",
  },
];

export default function NotificationNav({ onClose }) {
  return (
    <div className="relative w-[430px]  overflow-hidden rounded-[28px] border border-indigo-500/20 bg-black/95 backdrop-blur-3xl shadow-[0_0_80px_rgba(99,102,241,0.25)]">
      <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="relative border-b border-indigo-500/10 px-5 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10">
              <Bell className="h-6 w-6 text-indigo-400" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                Notifications
              </h3>

              <div className="mt-1 flex items-center gap-2 text-xs text-indigo-300/70">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{notifications.length} unread notifications</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="max-h-[460px] overflow-y-auto">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="group flex items-start gap-4 border-b border-white/[0.04] px-5 py-4 transition hover:bg-indigo-500/[0.05]"
          >
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10">
              <Bell className="h-5 w-5 text-indigo-400" />
              <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-indigo-400 shadow-[0_0_15px_rgba(129,140,248,1)]" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-white">
                  {notification.title}
                </p>

                <span className="whitespace-nowrap text-xs text-zinc-500">
                  {notification.time}
                </span>
              </div>

              <p className="mt-1 text-sm text-zinc-400">
                {notification.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-indigo-500/10 bg-gradient-to-b from-transparent to-indigo-500/[0.03] p-4">
        <button className="w-full rounded-2xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-3 font-medium text-indigo-300 transition hover:bg-indigo-500/20 hover:text-white">
          View All Notifications
        </button>
      </div>
    </div>
  );
}