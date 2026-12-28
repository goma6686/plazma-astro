import { slugifyStr } from "@utils/slugify";
import Dates from "./Dates";
import type { CollectionEntry } from "astro:content";
import GoingButton from "./GoingButton";

export interface Props {
  href?: string;
  frontmatter: CollectionEntry<"event">["data"];
  className?: string;
  drawLine?: boolean;
  slug?: string;
}

export default function EventCard({
  href,
  frontmatter,
  drawLine,
  className = "w-full",
  slug
}: Props) {
  const {
    title = 'No Upcoming Events :(',
    eventDatetime,
    eventEndDatetime,
    eventImage = 'elektroplazma_warped.png',
    description = (<p>
      <a className="group inline-block hover:text-skin-accent undefined" href={`/rent/`}>
      {"-> sound stuff to rent <-"}
      </a>
      </p>),
    eventImageUrl,
    location,
  } = frontmatter;

  const headerProps = {
    style: { viewTransitionName: slugifyStr(title) },
    className: "text-lg font-medium decoration-dashed hover:underline",
  };

  const imgSrc = eventImageUrl || eventImage;

  return (
    <>
      <li className="event-card my-2">
        <a
          href={href}
          className="text-xs text-skin-accent decoration-dashed underline-offset-4 focus-visible:no-underline focus-visible:underline-offset-0"
        >
          <h6 {...headerProps}>{title}</h6>
        </a>
        <Dates
          startDate={eventDatetime}
          endDate={eventEndDatetime}
          title={title}
          description={description}
          location={location}
        />
        {location && (
          <span className="flex items-center space-x-2 text-sm italic opacity-80 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" style={{ fill: "currentColor" }} aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.750 7-13a7 7 0 0 0-7-7zm0 9.5a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z" />
            </svg>
            <span>{location}</span>
          </span>
        )}
        <div>
          <p className="line-clamp-5">{description}</p>
        </div>
        {imgSrc ? (
          <div className={`${className} mx-auto px-0`}>
            <a href={href} className="block hover:opacity-90" tabIndex={-1} aria-hidden="true">
              <img
                src={imgSrc}
                className="post-image size-full w-screen p-2"
                style={{ maxWidth: "100%", margin: "auto" }}
                alt={title || "Event image"}
                loading="lazy"
                width="800"
                height="500"
              />
            </a>
          </div>
        ) : null}
        {slug &&
        <GoingButton slug={slug} end={eventEndDatetime} />
        }
      </li>
      {drawLine ? (
        <div className={`mx-auto w-full px-0`}>
          <hr className="border-skin-line" aria-hidden={true} />
        </div>
      ) : null}
    </>
  );
}
