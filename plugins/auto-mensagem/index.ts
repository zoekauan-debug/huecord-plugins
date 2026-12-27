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
        clearD
