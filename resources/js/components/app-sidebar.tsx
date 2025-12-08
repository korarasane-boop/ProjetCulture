import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import AppLogo from '@/components/app-logo';
import { dashboard } from '@/routes';
import adminRoutes from '@/routes/admin';
import { edit as editProfile } from '@/routes/profile';
import { type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { FileText, LayoutGrid, ShieldCheck, UserCog, UsersRound } from 'lucide-react';

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const roleSlug = auth.user.role?.slug;

    const navItems: NavItem[] = [
        {
            title: 'Tableau',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Profil & reglages',
            href: editProfile(),
            icon: UserCog,
        },
    ];

    if (roleSlug === 'administrateur') {
        navItems.push(
            {
                title: 'Contenus',
                href: adminRoutes.contents.index(),
                icon: FileText,
            },
            {
                title: 'Demandes de roles',
                href: adminRoutes.contributions.index(),
                icon: ShieldCheck,
            },
            {
                title: 'Utilisateurs',
                href: adminRoutes.users.index(),
                icon: UsersRound,
            },
        );
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
