import navItems from "../data/nav-items.json";
import { SHOW_INDUSTRIES, SHOW_GCC_SOLUTIONS, SHOW_CAREERS, isProductVisible } from "@/config/siteConfig";

const getNavItems = () => {
    let items = navItems || [];
    if (!SHOW_INDUSTRIES) {
        items = items.filter((item) => item?.name !== "Industries");
    }
    if (!SHOW_GCC_SOLUTIONS) {
        items = items.filter((item) => item?.name !== "GCC Solutions");
    }
    if (!SHOW_CAREERS) {
        items = items.filter((item) => item?.name !== "Career");
    }
    items = items.map((item) => {
        if (item?.name === "Products" && item?.submenu) {
            return {
                ...item,
                submenu: item.submenu.filter(isProductVisible),
            };
        }
        return item;
    });
    return items;
};

export default getNavItems;