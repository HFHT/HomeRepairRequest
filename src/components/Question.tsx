import { Card, Group, Radio, Text } from "@mantine/core"
import { useContext } from "react";
import { MainContext } from "../context/MainContext";
import { QuestionsType } from "../hooks";

type QuestionType = {
  questionKey: string,
  show: boolean,
  showErrors?: boolean,   // highlight the question if it is unanswered
}
export const Question = ({ questionKey, show, showErrors = false }: QuestionType) => {
  const { state, dispatch, language, questions } = useContext(MainContext);
  if (!show || !questions) return <></>
  let theQuestion = questions.find((q: QuestionsType) => q.key === questionKey)

  const hasError = showErrors && !(questionKey in state.answers)

  return (
    <>
      <Card padding='sm' mt='md' mb='xs' data-error={hasError}
        style={hasError ? { borderColor: 'var(--mantine-color-error)', borderWidth: 2 } : undefined}>
        <Radio.Group withAsterisk
          value={state.answers[questionKey] ?? null}
          error={hasError ? (language === 'es' ? 'Por favor seleccione Si o No.' : 'Please select Yes or No.') : undefined}
          label={theQuestion && theQuestion!.q[language]}
          onChange={(v: string) => dispatch({ type: 'answer', payload: { key: questionKey, value: v } })}
        >
          <Group justify='flex-start' gap='xl' mt='sm' mb='xs'>
            <Radio value='yes' label={language === 'es' ? 'Si' : 'Yes'} />
            <Radio value='no' label='No' />
          </Group>
        </Radio.Group>
        <Card.Section withBorder inheritPadding>
          <Text size='sm' c='dimmed' py='xs'>
            {theQuestion && theQuestion!.d[language]}
          </Text>
        </Card.Section>
      </Card>
    </>
  )
}