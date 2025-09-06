"use client";

import { MenuIcon } from "lucide-react";


import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { cn } from "../../lib/utils";



const links = [
    {
        path: "/",
        label: "Home",
    },
    {
        path: "/products",
        label: "Products",
    },
    {
        path: "/category",
        label: "Categories",
    },
    {
        path: "/prands",
        label: "Brands",
    },
]

const Navbar = () => {
    const pathname = usePathname();
    const { data: session, status } = useSession()

    return (
        <section className="py-4">
            <div className="container mx-auto ">
                <nav className="flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2"
                    >
                        <span className="text-lg font-semibold tracking-tighter">
                            Exclusive
                        </span>
                    </Link>
                    <NavigationMenu className="hidden lg:block">
                        <NavigationMenuList>
                            {links.map((link) => (
                                <NavigationMenuItem key={link.path}>
                                    <NavigationMenuLink
                                        asChild className={cn(
                                            navigationMenuTriggerStyle(),
                                            pathname === link.path && "underline"
                                        )}>
                                        <Link href={link.path}>
                                            {link.label}
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                    <div className="hidden items-center gap-4 lg:flex">
                        {
                            status === 'loading' ? <span>loading...</span> : (
                                status === 'unauthenticated' ? (
                                    <>
                                        <Button variant="outline" asChild>
                                            <Link href={'/login'}>Sign in</Link>
                                        </Button>
                                        <Button variant="outline" asChild>
                                            <Link href={'/register'}>sign up</Link>
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <span>{session?.user?.name}</span>
                                        <Button variant="outline" onClick={() => signOut({callbackUrl:"/login"})}>
                                            sign out
                                        </Button>
                                    </>
                                )
                            )
                        }

                    </div>
                    <Sheet>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="outline" size="icon">
                                <MenuIcon className="h-4 w-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="top" className="max-h-screen overflow-auto">
                            <SheetHeader>
                                <SheetTitle>
                                    <Link
                                        href="/"
                                        className="flex items-center gap-2"
                                    >

                                        <span className="text-lg font-semibold tracking-tighter">
                                            Exclusive
                                        </span>
                                    </Link>
                                </SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col p-4">
                                <div className="flex flex-col gap-6">


                                    {links.map((link) => (
                                        <Link
                                            key={link.path}
                                            href={link.path}
                                            className="text-base font-medium hover:text-primary transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                                <div className="mt-6 flex flex-col gap-4">
                                    {
                            status === 'loading' ? <span>loading...</span> : (
                                status === 'unauthenticated' ? (
                                    <>
                                        <Button variant="outline" asChild>
                                            <Link href={'/login'}>Sign in</Link>
                                        </Button>
                                        <Button variant="outline" asChild>
                                            <Link href={'/register'}>sign up</Link>
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <span>{session?.user?.name}</span>
                                        <Button variant="outline" onClick={() => signOut({callbackUrl:"/login"})}>
                                            sign out
                                        </Button>
                                    </>
                                )
                            )
                        }
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </nav>
            </div>
        </section>
    );
};

export { Navbar };
