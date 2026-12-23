import { getReviews } from "@/lib/reviews";
import { Star } from "./icons";
import { Strip } from "./Strip";

const Stars = ({ n }: { n: number }) => <span role="img" aria-label={`${n} out of 5 stars`} className="flex gap-0.5 text-bronze">{[1, 2, 3, 4, 5].map((s) => <Star key={s} on={s <= n} />)}</span>;

export async function Reviews() {
  const data = await getReviews();
  const has = data.reviews.length > 0;
  return (
    <section aria-labelledby="reviews" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <div>
          <h2 id="reviews" className="t-2">Customer Reviews</h2>
          <p className="mt-3 font-display text-xl text-clay">Reviews from Google</p>
        </div>
        <div>
          {has && data.rating ? (
            <p className="flex items-center gap-2.5 text-lg"><span className="text-bronze"><Star on /></span> {data.rating.toFixed(1)} out of 5, from {data.count} Google reviews</p>
          ) : (
            <p className="lead max-w-[46ch]">We would rather you heard it from our customers directly. Look us up on Google to read reviews, or add your own if we have worked on your home or site.</p>
          )}
          <a href={data.url} target="_blank" rel="noopener" className="btn btn-line mt-6">Read Reviews on Google</a>
        </div>
      </div>
      {has && (
        <div className="mt-12">
          <Strip label="Customer reviews from Google" className="px-[clamp(1.15rem,4.5vw,4rem)]">
            {data.reviews.map((r) => (
              <li key={r.id} className="flex w-[min(26rem,84vw)] flex-col bg-linen p-7">
                <Stars n={r.rating} />
                <blockquote className="mt-4 line-clamp-[9]">{r.text}</blockquote>
                <p className="mt-auto pt-6 font-medium">{r.authorUrl ? <a href={r.authorUrl} target="_blank" rel="noopener nofollow" className="link">{r.author}</a> : r.author}</p>
                <p className="text-[0.95rem] text-soft">{r.date}, on Google</p>
              </li>
            ))}
          </Strip>
        </div>
      )}
    </section>
  );
}
