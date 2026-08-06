import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import BlogSidebar from "@/components/shared/sidebar/BlogSidebar";
import Image from "next/image";
import Link from "next/link";
import AuthorCard from "./AuthorCard";
import { parseMarkdownTablesInHtml } from "@/utils/markdownTableParser";

const BlogDetailsPrimary = ({ post, option, relatedPosts }) => {
	const { prevId, nextId, isPrevItem, isNextItem } = option || {};
	const { title, featuredImage, author, day, month, year, commentCount, avatar, content, authorDesc } = post || {};
	return (
		<section className="tj-blog-section section-gap slidebar-stickiy-container">
			<div className="container">
				<div className="row row-gap-5">
					<div className="col-lg-8">
						<div className="post-details-wrapper">






							{/* Table of Contents */}
							{(() => {
								// Process content to extract headings and inject IDs
								const processContent = (rawHtml) => {
									if (!rawHtml) return { processedContent: "", headings: [] };

									// Parse any embedded markdown tables first
									const html = parseMarkdownTablesInHtml(rawHtml);

									const headings = [];
									const processedContent = html.replace(/<h([2-4])[^>]*>(.*?)<\/h\1>/gi, (match, level, text) => {
										const cleanText = text.replace(/<[^>]*>/g, '');
										const id = cleanText
											.toLowerCase()
											.replace(/[^a-z0-9]+/g, '-')
											.replace(/(^-|-$)/g, '');

										headings.push({ id, text: cleanText, level: parseInt(level) });
										return `<h${level} id="${id}">${text}</h${level}>`;
									});

									return { processedContent, headings };
								};

								const { processedContent, headings } = processContent(content);

								return (
									<>
										{headings.length > 0 && (
											<div className="blog-toc-wrapper wow fadeInUp" data-wow-delay=".3s" suppressHydrationWarning={true}>
												<div className="toc-header">
													<i className="fa-regular fa-list-ul"></i>
													<h4 className="toc-title">Table of Contents</h4>
												</div>
												<ul className="toc-list">
													{headings.map((heading, index) => (
														<li key={index} className={`toc-item level-${heading.level}`}>
															<a href={`#${heading.id}`}>{heading.text}</a>
														</li>
													))}
												</ul>
											</div>
										)}

										<div className="blog-text">
											<div
												className="wow fadeInUp wp-content"
												data-wow-delay=".3s"
												dangerouslySetInnerHTML={{ __html: processedContent }}
												suppressHydrationWarning={true}
											/>
										</div>
										<AuthorCard
											author={author}
											avatar={avatar}
											role={authorDesc}
										/>
									</>
								);
							})()}

							{/* Tags and Social Share */}
							<div className="tags-share-wrapper wow fadeInUp" data-wow-delay="0.3s" suppressHydrationWarning={true}>
								{/* Tags */}
								<div className="tags-section">
									<span>Tags:</span>
									{post.tags && post.tags.map((tag, index) => (
										<Link
											key={index}
											href={`/blogs/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
										>
											{tag}
										</Link>
									))}
								</div>

								{/* Social Share */}
								<div className="share-section">
									<span>Share:</span>
									<div className="social-icons">
										{(() => {
											const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://enfycon.com";
											const shareUrl = `${baseUrl}/blogs/${post.id || ""}`;
											return (
												<>
													<a
														href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
														target="_blank"
														rel="noopener noreferrer"
														className="facebook"
													>
														<i className="fa-brands fa-facebook-f"></i>
													</a>
													<a
														href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title || "")}`}
														target="_blank"
														rel="noopener noreferrer"
														className="twitter"
													>
														<i className="fa-brands fa-x-twitter"></i>
													</a>
													<a
														href={`https://wa.me/?text=${encodeURIComponent(`${title || ""} ${shareUrl}`.trim())}`}
														target="_blank"
														rel="noopener noreferrer"
														className="whatsapp"
													>
														<i className="fa-brands fa-whatsapp"></i>
													</a>
													<a
														href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
														target="_blank"
														rel="noopener noreferrer"
														className="linkedin"
													>
														<i className="fa-brands fa-linkedin-in"></i>
													</a>
												</>
											);
										})()}
									</div>
								</div>
							</div>

							<div
								className="tj-post__navigation  wow fadeInUp"
								data-wow-delay="0.3s"
								suppressHydrationWarning={true}
							>
								{/* <!-- previous post --> */}
								<div
									className="tj-nav__post previous"
									style={{ visibility: isPrevItem ? "visible" : "hidden" }}
								>
									<div className="tj-nav-post__nav prev_post">
										<Link href={isPrevItem ? `/blogs/${prevId}` : "#"}>
											<span>
												<i className="tji-arrow-left"></i>
											</span>
											Previous
										</Link>
									</div>
								</div>
								<Link href={"/blogs"} className="tj-nav-post__grid">
									<i className="tji-window"></i>
								</Link>
								{/* <!-- next post --> */}
								<div
									className="tj-nav__post next"
									style={{ visibility: isNextItem ? "visible" : "hidden" }}
								>
									<div className="tj-nav-post__nav next_post">
										<Link href={isNextItem ? `/blogs/${nextId}` : "#"}>
											Next
											<span>
												<i className="tji-arrow-right"></i>
											</span>
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="col-lg-4">
						<BlogSidebar relatedPosts={relatedPosts} />
					</div>
				</div>
			</div>
		</section>
	);
};

export default BlogDetailsPrimary;
