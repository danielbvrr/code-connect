import type { ReactNode } from 'react'

type AuthTemplateProps = {
  bannerSrc: string
  title: string
  subtitle: string
  children: ReactNode
}

/** Layout compartilhado pelas páginas de autenticação (login e cadastro). */
export function AuthTemplate({
  bannerSrc,
  title,
  subtitle,
  children,
}: AuthTemplateProps) {
  return (
    <main className="relative isolate flex min-h-svh items-center justify-center overflow-hidden p-4">
      <img
        src="/background-chain.svg"
        alt=""
        className="pointer-events-none absolute -top-1 left-[7.4%] -z-10 hidden md:block"
      />
      <img
        src="/background-chain.svg"
        alt=""
        className="pointer-events-none absolute right-[7.4%] bottom-0 -z-10 hidden md:block"
      />

      <div className="grid w-full max-w-md items-center gap-8 rounded-4xl bg-surface p-6 md:max-w-[62.125rem] md:grid-cols-2 md:gap-0 md:p-14">
        <img
          src={bannerSrc}
          alt="Code Connect"
          className="mx-auto hidden w-full max-w-[25.4375rem] md:block"
        />

        <section className="mx-auto w-full max-w-[21.625rem] px-3.5">
          <h1 className="text-[1.9375rem] font-semibold">{title}</h1>
          <p className="mt-6 text-[1.375rem]">{subtitle}</p>
          <div className="mt-10">{children}</div>
        </section>
      </div>
    </main>
  )
}
