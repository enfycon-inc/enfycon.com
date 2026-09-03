import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ProductDetailsPrimary2 from "@/components/sections/products/ProductDetailsPrimary2";
import { productsData } from "@/data/productsData";
import getPreviousNextItem from "@/libs/getPreviousNextItem";

const ProductDetailsMain2 = ({ currentItemId }) => {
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
				breadcrums={[
					{ name: "Products", path: "/products" },
					{ name: title || "Product Details", path: `/products2/${currentId}` }
				]}
				image={currentItem?.image}
				ctaText={currentId === "enfysync" || currentId === "ivaak-ai" ? "Request Demo" : undefined}
				ctaLink={currentId === "enfysync" || currentId === "ivaak-ai" ? "#demo-form" : undefined}
			/>
			<ProductDetailsPrimary2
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

export default ProductDetailsMain2;
