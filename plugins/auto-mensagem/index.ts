import { getModules } from '@huecord/modules/finders'
import { withProps } from '@huecord/modules/finders/filters'
import SettingsComponent from './settings'

export interface Settings {
    canalId: string
    frase: string
    ativo: boolean
    ultimoEnvio: number
}

export const Padrao: Settings = {
    canalId: '',
    frase: '',
    ativo: false,
    ultimoEnvio: 0,
}

interface MessageActions {
    sendMessage(
        channelId: string,
        message: { content: string },
        clearDraft: boolean,
    ): unknown
    receiveMessage: unknown
}

const Hora = 60 * 60 * 1000

export default plugin<{ jsonStorage: Settings }>({
    jsonStorage: { load: true, default: Padrao },
    start({ cleanup, jsonStorage, plugin }) {
        let messages: MessageActions | undefined

        const verificar = () => {
            const s = { ...Padrao, ...jsonStorage.cache }
            const agora = Date.now()
            if (
                !messages ||
                !s.ativo ||
                !s.canalId.trim() ||
                !s.frase.trim() ||
                agora - s.ultimoEnvio < Hora
            )
                return

            jsonStorage.set({ ultimoEnvio: agora })
            Promise.resolve()
                .then(() =>
                    messages!.sendMessage(
                        s.canalId.trim(),
                        { content: s.frase },
                        false,
                    ),
                )
                .catch(e => {
                    jsonStorage.set({ ativo: false })
                    plugin.reportError(`Falha ao enviar: ${String(e)}`)
                })
        }

        const timer = setInterval(verificar, 30_000)

        cleanup(
            () => clearInterval(timer),
            getModules(
                withProps<MessageActions>('sendMessage', 'receiveMessage'),
                module => {
                    messages = module
                },
            ),
        )
    },
    SettingsComponent,
})
