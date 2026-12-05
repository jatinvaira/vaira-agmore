import { db } from '@/lib/db'

export async function getPublishedFunnelPage(domain: string, pathName = '') {
  const funnel = await db.funnel.findUnique({
    where: {
      subDomainName: domain,
      published: true,
    },
    include: {
      FunnelPages: {
        orderBy: { order: 'asc' },
      },
    },
  })

  if (!funnel) return null

  const pageData = funnel.FunnelPages.find(
    (page) => page.pathName === pathName
  )

  if (!pageData) return null

  await db.funnelPage.update({
    where: { id: pageData.id },
    data: { visits: { increment: 1 } },
  })

  return { funnel, pageData }
}
