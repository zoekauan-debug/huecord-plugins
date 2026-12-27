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
