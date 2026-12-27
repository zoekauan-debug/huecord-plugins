import Page from '@huecord/components/Page'
import { Design } from '@huecord/discord/design'
import { ScrollView } from 'react-native'
import { Padrao } from '.'
import type { Settings } from '.'
import type { PluginSettingsComponent } from '@huecord/plugins/types'
import type { ComponentProps } from 'react'

const { Stack, TableRowGroup, TableSwitchRow, Text, TextInput } = Design

type Props = ComponentProps<PluginSettingsComponent<{ jsonStorage: Settings }>>

export default function SettingsComponent({
    api: { jsonStorage: storage },
}: Props) {
    const s = { ...Padrao, ...storage.use() }

    return (
        <ScrollView keyboardShouldPersistTaps="handled">
            <Page>
                <Stack spacing={16}>
                    <Text variant="text-sm/medium">ID da conversa (DM)</Text>
                    <TextInput
                        placeholder="ID do canal"
                        defaultValue={s.canalId}
                        onChange={canalId =>
                            storage.set({ canalId, ativo: false })
                        }
                    />
                    <Text variant="text-sm/medium">Frase</Text>
                    <TextInput
                        placeholder="Escreva a frase"
                        defaultValue={s.frase}
                        maxLength={2000}
                        onChange={frase => storage.set({ frase })}
                    />
                    <TableRowGroup title="Envio">
                        <TableSwitchRow
                            label="Enviar a cada 1 hora"
                            subLabel="Ligue só se a pessoa topou receber."
                            value={s.ativo}
                            onValueChange={ativo =>
                                storage.set({ ativo, ultimoEnvio: Date.now() })
                            }
                        />
                    </TableRowGroup>
                </Stack>
            </Page>
        </ScrollView>
    )
}
