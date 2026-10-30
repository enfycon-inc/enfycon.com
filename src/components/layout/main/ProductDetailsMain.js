import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ProductDetailsPrimary from "@/components/sections/products/ProductDetailsPrimary";
import { productsData } from "@/data/productsData";
import getPreviousNextItem from "@/libs/getPreviousNextItem";

const ProductDetailsMain = ({ currentItemId }) => {
	const items = productsData;
	const currentId = currentItemId;
	const { prevId, nextId, currentItem, isPrevItem, isNextItem } =
		getPreviousNextItem(items, currentId);
	const { title, tagline } = currentItem || {};

	return (
		<div>
			<FullScreenHero
				title={title ? title : "Product Details"}
				text={tagline || currentItem?.desc || "Product Details"}
				breadcrums={[{ name: "Products", path: "/products" }]}
				currentName={title}
				image={currentItem?.image}
				ctaText={currentId === "tenderlinked" ? "Request Subscription / Demo" : (currentId === "enfysync" || currentId === "ivaak-ai" ? "Request Demo" : undefined)}
				ctaLink={currentId === "enfysync" || currentId === "tenderlinked" || currentId === "ivaak-ai" ? "#demo-form" : undefined}
			/>
			<ProductDetailsPrimary
				option={{
					currentItem,
					items,
					currentId,
					prevId,
					nextId,
					isPrevItem,
					isNextItem,
				}}
			/>
		</div>
	);
};

export default ProductDetailsMain;
