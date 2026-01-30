"use client";

import { Plus, MessageSquare } from "lucide-react";

type Session = {
  id: string;
  title: string;
  updatedAt: number;
};

export default function SidebarContent(props: {
  sessions: Session[];
  activeSessionId: string | null;
  selectSession: (id: string) => void;
  createNewSession: () => void;
}) {
  const { sessions, activeSessionId, selectSession, createNewSession } = props;

  return (
    <div className="h-full flex flex-col">
      {/* Top */}
      <div className="p-4 border-b border-gray-50">
        <div className="flex items-center justify-between">
          <div className="text-sm font-black uppercase tracking-tight">
            Hooks Sessions
          </div>

          <button
            onClick={createNewSession}
            className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center hover:scale-105 transition"
            title="New session"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3 text-[11px] text-gray-400 font-semibold">
          {sessions.length} session{sessions.length === 1 ? "" : "s"}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2">
        {sessions.map((s) => {
          const active = s.id === activeSessionId;
          return (
            <button
              key={s.id}
              onClick={() => selectSession(s.id)}
              className={`w-full text-left px-3 py-3 rounded-xl flex items-center gap-3 transition ${
                active
                  ? "bg-black text-white"
                  : "bg-white hover:bg-gray-50 text-black"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  active ? "bg-white/10" : "bg-gray-100"
                }`}
              >
                <MessageSquare
                  className={`w-4 h-4 ${active ? "text-white" : "text-black"}`}
                />
              </div>

              <div className="min-w-0">
                <div className="text-sm font-bold truncate">{s.title}</div>
                <div
                  className={`text-[11px] font-medium truncate ${
                    active ? "text-white/70" : "text-gray-400"
                  }`}
                >
                  {new Date(s.updatedAt).toLocaleString()}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
