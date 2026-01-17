

type NavProps = {
    href: string;
    title: string;
    id: number;
}

export const navLinks: NavProps[] = [
    {
        title: 'Home',
        href: '/',
        id: 1
    },
    {
        title: 'Features',
        href: '#features',
        id: 2
    },
    {
        title: 'Gallery',
        href: '#gallery',
        id: 3
    },
    {
        title: 'Plans',
        href: '#plans',
        id: 4
    },
    {
        title: 'Contact',
        href: '#contact',
        id: 5
    }
]