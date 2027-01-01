"use client";

import { useState, useEffect } from "react";
import { Review } from "@/lib/types";
import { getProductReviewsAction, addProductReviewAction } from "@/app/actions/shop";
import { toast } from "sonner";
import { Star, Send, User } from "lucide-react";

interface Props {
    productId: string;
}

export default function ProductReviews({ productId }: Props) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [newReview, setNewReview] = useState({ userName: "", rating: 5, comment: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isCurrentProduct = true;
        setIsLoading(true);
        setReviews([]);

        const fetchReviews = async () => {
            try {
                const data = await getProductReviewsAction(productId);
                if (isCurrentProduct) setReviews(data);
            } catch (error) {
                if (isCurrentProduct) console.error("Error fetching reviews:", error);
            } finally {
                if (isCurrentProduct) setIsLoading(false);
            }
        };
        fetchReviews();
        return () => {
            isCurrentProduct = false;
        };
    }, [productId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newReview.userName.trim() || newReview.comment.trim().length < 8) {
            toast.error("Completá tu nombre y escribí una opinión de al menos 8 caracteres");
            return;
        }

        setIsSubmitting(true);
        try {
            const review: Review = {
                id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Math.random().toString(36).substring(2) + Date.now().toString(36),
                productId,
                userName: newReview.userName,
                rating: newReview.rating,
                comment: newReview.comment,
                date: new Date().toISOString(),
            };

            const saved = await addProductReviewAction(review);
            if (!saved) {
                toast.error("No pudimos publicar el comentario");
                return;
            }
            toast.success("¡Comentario añadido!");

            // Logic: Prepend and limit to 10 locally
            const updated = [review, ...reviews].slice(0, 10);
            setReviews(updated);
            setNewReview({ userName: "", rating: 5, comment: "" });
        } catch (error) {
            toast.error("Error al publicar el comentario");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mt-12 border-t border-[#deded4] pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Reviews List */}
                <div>
                    <h3 className="mb-8 text-2xl font-semibold text-[#11110f] md:text-3xl flex items-center gap-4">
                        Opiniones de <span className="text-[#c8f31d] italic">Clientes</span>
                        <span className="text-sm font-bold rounded-full bg-[#f5f3f0] px-3 py-1 text-[#6d726a]">
                            {reviews.length}
                        </span>
                    </h3>

                    {isLoading ? (
                        <div role="status" aria-label="Cargando opiniones del producto" className="space-y-4 animate-pulse motion-reduce:animate-none">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-24 rounded-2xl bg-[#f4f4ed]" />
                            ))}
                        </div>
                    ) : reviews.length > 0 ? (
                        <div className="space-y-6">
                            {reviews.map((review) => (
                                <div key={review.id} className="rounded-[1.5rem] border border-[#deded4] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-[#8d9388]">
                                                <User size={20} aria-hidden="true" />
                                            </div>
                                            <div>
                                                <p className="font-black text-[#11110f] leading-none mb-1">{review.userName}</p>
                                                <p className="text-[10px] text-[#8d9388] font-bold uppercase tracking-widest">
                                                    {new Date(review.date).toLocaleDateString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" })}
                                                </p>
                                            </div>
                                        </div>
                                        <div role="img" aria-label={`Calificación: ${review.rating} de 5 estrellas`} className="flex text-[#bca7ff]">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} aria-hidden="true" />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-[#6d726a] leading-relaxed">
                                        {review.comment}
                                    </p>
                                </div>
                            ))}
                            {reviews.length === 10 && (
                                <p className="text-center text-[10px] font-black uppercase tracking-widest text-[#8d9388] py-4">
                                    Límite alcanzado: Los comentarios antiguos se irán borrando
                                </p>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-[1.5rem] bg-white border border-dashed border-[#deded4] p-10 text-center">
                            <p className="text-[#6d726a] font-medium">Sé el primero en opinar sobre este producto.</p>
                        </div>
                    )}
                </div>

                {/* Submit Form */}
                <div className="sticky top-28 h-fit rounded-[1.5rem] border border-[#deded4] bg-white p-6 md:p-8">
                    <h4 className="mb-6 text-2xl font-semibold text-[#11110f]">Dejá tu comentario</h4>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="review-name" className="text-xs font-bold uppercase tracking-widest text-[#6d726a] mb-2 block">Nombre</label>
                            <input
                                id="review-name"
                                type="text"
                                required
                                placeholder="Tu nombre"
                                className="w-full px-6 py-4 rounded-xl border border-[#deded4] bg-white focus:border-[#c8f31d] transition-all outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                maxLength={80}
                                value={newReview.userName}
                                onChange={(e) => setNewReview({ ...newReview, userName: e.target.value })}
                            />
                        </div>

                        <fieldset className="min-w-0">
                            <legend className="text-xs font-bold uppercase tracking-widest text-[#6d726a] mb-2">Calificación</legend>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <button
                                        key={num}
                                        type="button"
                                        aria-label={`${num} estrella${num === 1 ? "" : "s"}`}
                                        aria-pressed={num === newReview.rating}
                                        onClick={() => setNewReview({ ...newReview, rating: num })}
                                        className={`review-rating-button inline-flex min-h-11 min-w-11 items-center justify-center transition-colors ${num <= newReview.rating ? 'text-[#bca7ff]' : 'text-[#deded4]'}`}
                                    >
                                        <Star fill={num <= newReview.rating ? "currentColor" : "none"} size={24} aria-hidden="true" />
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <div>
                            <label htmlFor="review-comment" className="text-xs font-bold uppercase tracking-widest text-[#6d726a] mb-2 block">Tu Opinión</label>
                            <textarea
                                id="review-comment"
                                required
                                minLength={8}
                                placeholder="¿Qué te pareció el producto?"
                                rows={4}
                                className="w-full px-6 py-4 rounded-xl border border-[#deded4] bg-white focus:border-[#c8f31d] transition-all outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500] resize-none"
                                maxLength={1000}
                                value={newReview.comment}
                                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-5 bg-[#11110f] text-white rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform motion-reduce:transition-none motion-reduce:hover:scale-100 shadow-lg shadow-[#11110f]/15 flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {isSubmitting ? "Enviando..." : "Publicar Comentario"}
                            <Send size={18} aria-hidden="true" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
