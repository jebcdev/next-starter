"use client";

// components/auth/register-form.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";

export function RegisterForm() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-8">
                <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-sm border border-zinc-800 bg-zinc-900/50">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono text-zinc-400 tracking-widest uppercase">
                        Nuevo acceso
                    </span>
                </div>

                <h1
                    className="text-3xl font-black text-white tracking-tight leading-none mb-2"
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                >
                    Crear
                    <br />
                    <span className="text-emerald-400">cuenta.</span>
                </h1>
                <p className="text-sm text-zinc-500 mt-3">
                    Completa los datos para registrarte en el sistema.
                </p>
            </div>

            {/* Form */}
            <div className="space-y-4">
                {/* Nombre completo */}
                <div className="space-y-2">
                    <Label
                        htmlFor="fullname"
                        className="text-xs font-mono text-zinc-400 uppercase tracking-widest"
                    >
                        Nombre completo
                    </Label>
                    <Input
                        id="fullname"
                        type="text"
                        placeholder="Juan Pérez"
                        className="bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600
                                   focus:border-emerald-500 focus:ring-0 focus-visible:ring-0
                                   focus-visible:ring-offset-0 focus-visible:border-emerald-500
                                   rounded-sm h-11 font-mono text-sm transition-colors"
                    />
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <Label
                        htmlFor="email"
                        className="text-xs font-mono text-zinc-400 uppercase tracking-widest"
                    >
                        Correo electrónico
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="usuario@correo.com"
                        className="bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600
                                   focus:border-emerald-500 focus:ring-0 focus-visible:ring-0
                                   focus-visible:ring-offset-0 focus-visible:border-emerald-500
                                   rounded-sm h-11 font-mono text-sm transition-colors"
                    />
                </div>

                {/* Password */}
                <div className="space-y-2">
                    <Label
                        htmlFor="password"
                        className="text-xs font-mono text-zinc-400 uppercase tracking-widest"
                    >
                        Contraseña
                    </Label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Mínimo 8 caracteres"
                            className="bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600
                                       focus:border-emerald-500 focus:ring-0 focus-visible:ring-0
                                       focus-visible:ring-offset-0 focus-visible:border-emerald-500
                                       rounded-sm h-11 font-mono text-sm pr-10 transition-colors"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
                        >
                            {showPassword ? (
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Role */}
                <div className="space-y-2">
                    <Label className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                        Rol en el sistema
                    </Label>
                    <Select>
                        <SelectTrigger
                            className="bg-zinc-900 border-zinc-800 text-zinc-400 
                                       focus:border-emerald-500 focus:ring-0
                                       data-[placeholder]:text-zinc-600
                                       rounded-sm h-11 font-mono text-sm transition-colors"
                        >
                            <SelectValue placeholder="Selecciona un rol" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-800 rounded-sm">
                            <SelectItem
                                value="admin"
                                className="text-zinc-300 font-mono text-sm focus:bg-zinc-800 focus:text-emerald-400"
                            >
                                Administrador
                            </SelectItem>
                            <SelectItem
                                value="user"
                                className="text-zinc-300 font-mono text-sm focus:bg-zinc-800 focus:text-emerald-400"
                            >
                                Usuario
                            </SelectItem>
                            <SelectItem
                                value="viewer"
                                className="text-zinc-300 font-mono text-sm focus:bg-zinc-800 focus:text-emerald-400"
                            >
                                Visualizador
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2.5 pt-1">
                    <Checkbox
                        id="terms"
                        className="border-zinc-700 data-[state=checked]:bg-emerald-500 
                                   data-[state=checked]:border-emerald-500 rounded-sm mt-0.5"
                    />
                    <Label
                        htmlFor="terms"
                        className="text-xs text-zinc-500 font-mono cursor-pointer leading-relaxed"
                    >
                        Acepto los{" "}
                        <Link href="/terms" className="text-emerald-500 hover:text-emerald-400 transition-colors">
                            términos de uso
                        </Link>{" "}
                        y la{" "}
                        <Link href="/privacy" className="text-emerald-500 hover:text-emerald-400 transition-colors">
                            política de privacidad
                        </Link>
                    </Label>
                </div>

                {/* Submit */}
                <Button
                    type="button"
                    className="w-full h-11 bg-emerald-500 hover:bg-emerald-400 text-black font-bold
                               font-mono text-sm tracking-widest uppercase rounded-sm transition-all
                               hover:shadow-[0_0_20px_rgba(52,211,153,0.3)] active:scale-[0.99]"
                >
                    Registrarse →
                </Button>

                {/* Divider */}
                <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-zinc-800" />
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-black px-3 text-xs text-zinc-600 font-mono">
                            ¿Ya tienes cuenta?
                        </span>
                    </div>
                </div>

                {/* Login link */}
                <Link href="/login">
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full h-11 border-zinc-800 bg-transparent text-zinc-400
                                   hover:bg-zinc-900 hover:text-zinc-100 hover:border-zinc-700
                                   font-mono text-sm tracking-widest uppercase rounded-sm transition-all"
                    >
                        Iniciar sesión
                    </Button>
                </Link>
            </div>
        </div>
    );
}