const LONG_TITLE = 24

export default function MovieTitle({ title }: { title: string }) {
  const size =
    title.length > LONG_TITLE
      ? 'text-[2.25rem] sm:text-[3rem] lg:text-[4.5rem]'
      : 'text-[3rem] sm:text-[4rem] lg:text-[6rem]'
  return <h1 className={`leading-[1.12] text-balance wrap-anywhere ${size}`}>{title}</h1>
}
