"use client"

import Link from "next/link"
import { useState } from "react"
import { Sparkles, Menu, User, Settings, LogOut, Zap } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LoginDialog } from "./LoginDialog"
import { signOut, useSession } from "@/lib/auth-client"

// Mock auth state - replace with real auth later
// const useAuth = () => {
//     const [isLoggedIn, setIsLoggedIn] = useState(false)
//     const user = isLoggedIn ? { name: "John Doe", email: "john@example.com", avatar: "", credits: 2, maxCredits: 5, isPremium: false } : null
//     return { isLoggedIn, user, login: () => setIsLoggedIn(true), logout: () => setIsLoggedIn(false) }
// }

export function Navbar() {
    const { data: session, isPending } = useSession()
    const [loginOpen, setLoginOpen] = useState(false)

    const isLoggedIn = !!session
    const user = session?.user


    const handleProtectedAction = (e: React.MouseEvent) => {
        if (!isLoggedIn) {
            e.preventDefault()
            setLoginOpen(true)
        }
    }

    return (
        <>
            <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <Link href="/" className="flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            Vivory
                        </span>
                    </Link>

                    <NavigationMenu className="hidden md:flex">
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                                    <Link href="/dashboard">
                                        Explore
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink
                                    asChild
                                    className={navigationMenuTriggerStyle()}
                                >
                                    <Button variant="secondary" onClick={handleProtectedAction}>
                                        Read
                                    </Button>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink
                                    asChild
                                    className={navigationMenuTriggerStyle()}
                                >
                                    <Button variant="secondary" onClick={handleProtectedAction}>
                                        My Stories
                                    </Button>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink
                                    asChild
                                    className={cn(
                                        navigationMenuTriggerStyle(),
                                        "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 hover:text-white"
                                    )}
                                >
                                    <Button onClick={handleProtectedAction}>
                                        {/* <Sparkles className="mr-2 h-4 w-4" /> */}
                                        Create
                                    </Button>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>

                    <div className="flex items-center gap-3">
                        {isLoggedIn && user ? (
                            <>
                                {!user.isPremium && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="hidden sm:flex items-center gap-2 text-xs"
                                    >
                                        <Zap className="h-3 w-3 text-yellow-500" />
                                        {user.credits}/{user.maxCredits} Credits
                                    </Button>
                                )}

                                {!user.isPremium && (
                                    <Button
                                        size="sm"
                                        className="hidden sm:flex bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                                    >
                                        Upgrade
                                    </Button>
                                )}

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={user.avatar} alt={user.name} />
                                                <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-white">
                                                    {user.name.split(" ").map(n => n[0]).join("")}
                                                </AvatarFallback>
                                            </Avatar>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56" align="end" forceMount>
                                        <div className="flex items-center justify-start gap-2 p-2">
                                            <div className="flex flex-col space-y-1 leading-none">
                                                <p className="font-medium">{user.name}</p>
                                                <p className="text-xs text-muted-foreground">{user.email}</p>
                                            </div>
                                        </div>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>
                                            <User className="mr-2 h-4 w-4" />
                                            Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Settings className="mr-2 h-4 w-4" />
                                            Settings
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={async () => await signOut()} className="text-red-600 focus:text-red-600">
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Sign Out
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" onClick={() => setLoginOpen(true)}>
                                    Login
                                </Button>
                                <Button
                                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                                    onClick={() => setLoginOpen(true)}
                                >
                                    Get Started
                                </Button>
                            </>
                        )}

                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="md:hidden">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-[300px]">
                                <SheetHeader>
                                    <SheetTitle className="flex items-center gap-2">
                                        <Sparkles className="h-5 w-5 text-primary" />
                                        Vivory
                                    </SheetTitle>
                                </SheetHeader>
                                <div className="mt-6 flex flex-col gap-4">
                                    <Link href="/dashboard" className="text-lg font-medium hover:text-primary transition-colors">
                                        Explore
                                    </Link>
                                    <button
                                        onClick={handleProtectedAction}
                                        className="text-left text-lg font-medium hover:text-primary transition-colors"
                                    >
                                        Read
                                    </button>
                                    <button
                                        onClick={handleProtectedAction}
                                        className="text-left text-lg font-medium hover:text-primary transition-colors"
                                    >
                                        My Stories
                                    </button>
                                    <button
                                        onClick={handleProtectedAction}
                                        className="flex items-center gap-2 text-lg font-medium text-primary"
                                    >
                                        <Sparkles className="h-4 w-4" />
                                        Create
                                    </button>
                                    {!isLoggedIn && (
                                        <div className="mt-4 flex flex-col gap-2">
                                            <Button variant="outline" onClick={() => setLoginOpen(true)}>
                                                Login
                                            </Button>
                                            <Button
                                                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                                                onClick={() => setLoginOpen(true)}
                                            >
                                                Get Started
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </nav>

            <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} onLogin={login} />
        </>
    )
}

