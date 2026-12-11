import { Badge, Button, Grid, Group, Progress, Text } from '@mantine/core'
import { badges, fullStackChallenge } from '../../data/simulator/challenges'
import { recipes } from '../../data/simulator/recipes'
import { isMet, progress } from '../../simulator/game'
import Panel from './Panel'

const sameSet = (a, b) => a.length === b.length && a.every((id) => b.includes(id))

export default function GamePanel({ selection, challenge, facts, onRecipe, onFullStack, onRandom }) {
  const { earned, percent } = progress(facts)
  const current = recipes.find((recipe) => sameSet(recipe.technologies, selection))
  const met = challenge && isMet(challenge, selection)
  const next = badges.find((badge) => !earned.includes(badge.id))

  return (
    <Grid gap="md">
      <Grid.Col span={{ base: 12, md: 4 }}>
        <Panel title="Recipes" h="100%">
          <Group gap="xs" mt="sm">
            {recipes.map((recipe) => (
              <Button
                key={recipe.id}
                size="xs"
                color="cyan"
                variant={current === recipe ? 'filled' : 'default'}
                c={current === recipe ? '#000' : undefined}
                aria-pressed={current === recipe}
                onClick={() => onRecipe(recipe)}
              >
                {recipe.name}
              </Button>
            ))}
          </Group>
          <Text fz="xs" c="gray.5" mt={6} mih={18}>
            {current ? current.origin : 'Your own combination'}
          </Text>
        </Panel>
      </Grid.Col>

      <Grid.Col span={{ base: 12, md: 8 }}>
        <Panel title="Challenges" h="100%">
          <Group gap="xs" mt="sm">
            <Button size="xs" variant="outline" color="cyan.4" onClick={onFullStack}>
              {fullStackChallenge.title}
            </Button>
            <Button size="xs" variant="outline" color="cyan.4" onClick={onRandom}>
              Random challenge
            </Button>
          </Group>
          {challenge && (
            <div role="status">
              <Text fz="sm" fw={600} c="gray.0" mt="sm">
                {challenge.title}
              </Text>
              <Text fz="sm" c="gray.4">
                {challenge.goal}
              </Text>
              <Text fz="sm" c={met ? 'teal.4' : 'yellow.4'}>
                {met ? '✓ Challenge complete' : 'Not there yet'}
              </Text>
            </div>
          )}
          <Group justify="space-between" mt="md" mb={4}>
            <Text fz="xs" c="gray.5">
              Progress
            </Text>
            <Text fz="xs" c="gray.5">
              {earned.length} of {badges.length} badges
            </Text>
          </Group>
          <Progress value={percent} color="cyan" aria-label="Progress" />
          <Group gap={6} mt="sm">
            {badges.map((badge) => {
              const has = earned.includes(badge.id)
              return (
                <Badge
                  key={badge.id}
                  tt="none"
                  variant={has ? 'filled' : 'outline'}
                  color={has ? 'cyan' : 'gray'}
                  c={has ? '#000' : undefined}
                  data-earned={has || undefined}
                  title={badge.how}
                  aria-label={`${badge.name}: ${has ? 'earned' : badge.how}`}
                >
                  {badge.name}
                </Badge>
              )
            })}
          </Group>
          <Text fz="xs" c="gray.5" mt="xs">
            {next ? `Next badge, ${next.name}: ${next.how.toLowerCase()}.` : 'You earned every badge.'}
          </Text>
        </Panel>
      </Grid.Col>
    </Grid>
  )
}
