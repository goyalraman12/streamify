import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, User, Settings, HelpCircle, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/auth-context/use-auth";

export const UserMenu = () => {
  const { user, signOut } = useAuth();
  const userInitial = user?.email?.[0].toUpperCase() || "U";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 cursor-pointer group"
          aria-label="User menu"
        >
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-sm font-bold">
            {userInitial}
          </div>
          <ChevronDown className="w-4 h-4 hidden md:block group-data-[state=open]:rotate-180 transition-transform" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-semibold truncate">
          {user?.email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem onSelect={() => {}}>
          <User className="w-4 h-4 mr-2" /> Profile
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={() => {}}>
          <Settings className="w-4 h-4 mr-2" /> Settings
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={() => {}}>
          <HelpCircle className="w-4 h-4 mr-2" /> Help Center
        </DropdownMenuItem>

        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={signOut}
          className="text-destructive focus:text-destructive"
        >
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
