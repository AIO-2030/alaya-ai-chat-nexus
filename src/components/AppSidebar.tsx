import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { User, FileText, Smartphone, ShoppingBag, Sparkles } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Profile", url: "/profile", icon: User },
  { title: "Contracts", url: "/contracts", icon: FileText },
  { title: "My Devices", url: "/my-devices", icon: Smartphone },
  { title: "Shop", url: "/shop", icon: ShoppingBag },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-64"} border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-sm`}
      collapsible="icon"
    >
      <SidebarContent className="bg-sidebar">
        <SidebarGroup className="px-4 py-6">
          <SidebarGroupLabel className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/70">
            <Sparkles className="h-4 w-4 text-brand-400" aria-hidden />
            Navigation
          </SidebarGroupLabel>
          
          <SidebarGroupContent>
            <SidebarMenu className="space-y-3">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      className={({ isActive }) => `
                        flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden
                        ${isActive
                          ? "border border-sidebar-border bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        }
                      `}
                    >
                      {({ isActive }) => (
                        <>
                          <div className={`relative z-10 rounded-lg p-2 ${
                        isActive 
                          ? "bg-background text-primary"
                          : "bg-sidebar-accent/60 group-hover:bg-background"
                      }`}>
                            <item.icon className="h-5 w-5 flex-shrink-0" />
                          </div>
                          
                          {!collapsed && (
                            <span className="font-semibold text-sm relative z-10">{item.title}</span>
                          )}
                          
                          {/* Active indicator */}
                          {isActive && !collapsed && (
                            <div className="absolute right-2 h-2 w-2 rounded-full bg-brand-400"></div>
                          )}
                        </>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
      </SidebarContent>
    </Sidebar>
  );
}
