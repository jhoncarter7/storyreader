"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn, signUp } from "@/lib/auth-client"
import { toast } from "sonner"

interface LoginDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onLogin: () => void
}

export function LoginDialog({ open, onOpenChange, onLogin }: LoginDialogProps) {
    const [isLoginMode, setIsLoginMode] = useState(true)
    const [isLoading, setIsLoading] = useState(false)
    const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)
        const formData = new FormData(e.currentTarget)
        const email = formData.get("email") as string
        const password = formData.get("password") as string
        const name = formData.get("name") as string
        try {
            if (isLoginMode) {
                await signIn.email({ email, password })
            } else {
                await signUp.email({ email, password, name })
            }
            onOpenChange(false)
        } catch (error) {
            toast("Authentication failed. Please try again.")
        } finally {
            setIsLoading(false)

        }

        onLogin()

    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center">
                        {isLoginMode ? "Welcome Back" : "Join Vivory"}
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        {isLoginMode
                            ? "Sign in to continue reading and creating stories"
                            : "Create an account to start your storytelling journey"
                        }
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAuthSubmit} className="space-y-4 mt-4">
                    {!isLoginMode && (
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" placeholder="Your name" />
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="you@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="••••••••" />
                    </div>
                    <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    >
                        {isLoginMode ? "Sign In" : "Create Account"}
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">
                        {isLoginMode ? "Don't have an account?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={() => setIsLoginMode(!isLoginMode)}
                            className="text-primary hover:underline font-medium"
                        >
                            {isLoginMode ? "Sign up" : "Sign in"}
                        </button>
                    </p>
                </form>
            </DialogContent>
        </Dialog>
    )
}
