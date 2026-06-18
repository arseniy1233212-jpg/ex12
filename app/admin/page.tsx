"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { BarChart3, LogIn } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const login = useAppStore((state) => state.login);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const ok = login(String(data.get("email")), String(data.get("password")));
    if (ok) router.push("/admin/dashboard");
    else setError("Введите любой email и пароль минимум из 4 символов.");
  }

  return (
    <main className="relative z-10 grid min-h-screen place-items-center px-4">
      <form onSubmit={onSubmit} className="glass w-full max-w-md rounded-lg p-7 shadow-neon">
        <div className="mb-7 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-lg border border-cyanfx/40 bg-cyanfx/10 text-cyanfx"><BarChart3 /></span>
          <div>
            <h1 className="text-2xl font-semibold">Вход в NeonLedger</h1>
            <p className="text-sm text-white/52">Демо-авторизация для SPA</p>
          </div>
        </div>
        <label className="mb-4 block">
          <span className="mb-2 block text-sm text-white/62">Email</span>
          <input name="email" type="email" defaultValue="admin@neon.local" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyanfx" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-white/62">Пароль</span>
          <input name="password" type="password" defaultValue="demo2026" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyanfx" />
        </label>
        {error && <p className="mt-4 rounded-lg border border-pinkfx/30 bg-pinkfx/10 px-4 py-3 text-sm text-pinkfx">{error}</p>}
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-cyanfx px-5 py-3 font-semibold text-ink transition hover:bg-limefx">
          Войти <LogIn size={18} />
        </button>
      </form>
    </main>
  );
}
