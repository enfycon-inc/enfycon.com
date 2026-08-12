import navItems from "../data/nav-items.json";

const getNavItems = () => {
    return navItems || [];
};

export default getNavItems;