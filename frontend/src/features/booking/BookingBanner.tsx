export default function BookingBanner({ url }: { url?: string | null }) {
  return (
    <div className="absolute inset-x-0 top-0 -z-10 h-100 overflow-hidden mask-b-from-0% lg:h-80 lg:mask-x-from-85% lg:mask-b-from-100%">
      {url && (
        <img
          className="size-full scale-110 object-cover object-[50%_25%] blur-[56px] brightness-35 lg:blur-[6px]"
          src={url}
          alt=""
        />
      )}
    </div>
  )
}
