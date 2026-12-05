import React from 'react'
import { db } from '@/lib/db'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Zap, PlayCircle } from 'lucide-react'

const AutomationsPage = async ({
  params,
}: {
  params: { subaccountId: string }
}) => {
  const automations = await db.automation.findMany({
    where: { subAccountId: params.subaccountId },
    include: {
      Trigger: true,
      Action: { orderBy: { order: 'asc' } },
      AutomationInstance: { orderBy: { createdAt: 'desc' }, take: 5 },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Automations</h1>
        <p className="text-muted-foreground">
          Configure triggers and automated actions for leads and contacts.
        </p>
      </div>

      {automations.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No automations configured yet for this subaccount.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {automations.map((automation) => (
            <Card key={automation.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <CardTitle className="text-lg">{automation.name}</CardTitle>
                  </div>
                  <Badge variant={automation.published ? 'default' : 'secondary'}>
                    {automation.published ? 'Active' : 'Paused'}
                  </Badge>
                </div>
                <CardDescription>
                  Trigger: {automation.Trigger?.type || 'Unassigned'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <PlayCircle className="h-4 w-4" />
                  <span>
                    {automation.Action.length} action(s) &middot;{' '}
                    {automation.AutomationInstance.length} recent run(s)
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default AutomationsPage
