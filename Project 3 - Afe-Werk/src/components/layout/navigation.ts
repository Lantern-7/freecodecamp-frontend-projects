
export interface NavigationItem {
  label: string;
  path: string;
}

export const primaryNavigation: NavigationItem[] = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Explore",
    path: "/explore",
  },
  {
    label: "Artists",
    path: "/artists",
  },
  {
    label: "Movements",
    path: "/movements",
  },
  {
    label: "Exhibitions",
    path: "/exhibitions",
  },
  {
    label: "Timeline",
    path: "/timeline",
  },
];

export const secondaryNavigation: NavigationItem[] = [
  {
    label: "My Collections",
    path: "/collections",
  },
  {
    label: "About",
    path: "/about",
  },
];
