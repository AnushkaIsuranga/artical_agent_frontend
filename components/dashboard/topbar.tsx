import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { MaterialIcon } from "@/components/ui/material-icon";

interface TopbarProps {
  searchPlaceholder: string;
}

export function Topbar({ searchPlaceholder }: TopbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-outline-variant/20 bg-surface/70 px-6 backdrop-blur-xl lg:ml-64 lg:px-8">
      <div className="relative w-full max-w-md">
        <MaterialIcon name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
        <Input className="rounded-full pl-10" placeholder={searchPlaceholder} />
      </div>
      <div className="ml-4 hidden items-center gap-4 md:flex">
        <button className="text-on-surface-variant transition-colors hover:text-primary">
          <MaterialIcon name="notifications" />
        </button>
        <button className="text-on-surface-variant transition-colors hover:text-primary">
          <MaterialIcon name="apps" />
        </button>
        <Avatar
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKb0dTBTjjFQg0fL0gCvCwnqyGYpyIAbQdItdjQLIlsQTQJcSfaWeCiXxnOZ4BFtzfeATazKwJhgezBEl2_cIFkPTR5py_VpKEQiLrQ7NrRiHxulKyfzt7BteL_0sj4l4uuTMeb6Ass9rjAQXAXiDXwjvMWB15296OocO5tJbu0i2c7ew3Se2wqUrqNU1Tcbk7LYEEZsNYHgCLTDzJ7YNABcPey8uqs3sKul1KD25Zz8Drt5LxKKv7eMM0aHhP8MeXgcAj5QV8igtd"
          alt="User profile"
        />
      </div>
    </header>
  );
}
