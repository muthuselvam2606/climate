'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Logo } from '@/components/icons';
import { Bell, BarChart2, Home, LayoutGrid, Settings, User as UserIcon } from 'lucide-react';
import { mockUser } from '@/lib/data';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent } from '../ui/sheet';

const navItems = [
  { href: '/', icon: Home, label: 'Dashboard' },
  { href: '/analytics', icon: BarChart2, label: 'Analytics' },
  { href: '/alerts', icon: Bell, label: 'Alerts', badge: '3' },
  { href: '/microgrids', icon: LayoutGrid, label: 'Microgrids' },
];

const bottomNavItems = [
    { href: '#', icon: UserIcon, label: 'Users' },
    { href: '#', icon: Settings, label: 'Settings' },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile();
  
  if (isMobile) {
    return (
        <div className="flex min-h-screen w-full flex-col">
          <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-30">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                  <UserIcon className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col p-0">
                <MobileSidebar />
              </SheetContent>
            </Sheet>
            <div className="flex items-center gap-2">
              <Logo className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold font-headline">Microgrid Monitor</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Notifications</span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
                      <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            {children}
          </main>
        </div>
      );
  }

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold font-headline">Microgrid Monitor</span>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-0 justify-between">
          <SidebarMenu className="w-full">
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton href={item.href} tooltip={item.label} className="justify-start">
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && <span className="ml-auto rounded-full bg-accent text-accent-foreground px-2 py-0.5 text-xs">{item.badge}</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarMenu className="w-full mt-auto">
            {bottomNavItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton href={item.href} tooltip={item.label} className="justify-start">
                    <item.icon />
                    <span>{item.label}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
            <div className="flex w-full items-center justify-end gap-4">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Toggle notifications</span>
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <Avatar className="h-8 w-8">
                        <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
                        <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="sr-only">Toggle user menu</span>
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem>Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
            {children}
        </main>
      </SidebarInset>
    </>
  );
}

function MobileSidebar() {
    return (
        <>
            <SidebarHeader className="border-b">
                <div className="flex items-center gap-2">
                    <Logo className="h-6 w-6 text-primary" />
                    <span className="text-lg font-semibold font-headline">Microgrid Monitor</span>
                </div>
            </SidebarHeader>
            <div className="flex-1 overflow-y-auto">
                <SidebarMenu className="w-full px-4 py-2">
                    {navItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <Link href={item.href} className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground hover:text-primary">
                            <item.icon className="h-5 w-5"/>
                            <span>{item.label}</span>
                            {item.badge && <span className="ml-auto rounded-full bg-accent text-accent-foreground px-2 py-0.5 text-xs">{item.badge}</span>}
                        </Link>
                    </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </div>
            <div className="mt-auto border-t p-4">
                <SidebarMenu className="w-full">
                    {bottomNavItems.map((item) => (
                        <SidebarMenuItem key={item.label}>
                            <Link href={item.href} className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground hover:text-primary">
                                <item.icon className="h-5 w-5"/>
                                <span>{item.label}</span>
                            </Link>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </div>
        </>
    )
}
