// *****************************************************************************
// Copyright (C) 2026 EclipseSource and others.
//
// This program and the accompanying materials are made available under the
// terms of the Eclipse Public License v. 2.0 which is available at
// http://www.eclipse.org/legal/epl-2.0.
//
// This Source Code may also be made available under the following Secondary
// Licenses when the conditions for such availability set forth in the Eclipse
// Public License v. 2.0 are satisfied: GNU General Public License, version 2
// with the GNU Classpath Exception which is available at
// https://www.gnu.org/software/classpath/license.html.
//
// SPDX-License-Identifier: EPL-2.0 OR GPL-2.0-only WITH Classpath-exception-2.0
// *****************************************************************************

import { injectable, interfaces } from '@theia/core/shared/inversify';
import { AbstractViewContribution, bindViewContribution } from '@theia/core/lib/browser/shell/view-contribution';
import { FrontendApplicationContribution, WidgetFactory } from '@theia/core/lib/browser';
import { SampleSidebarView } from './sample-sidebar-view.js';

/**
 * Contributes {@link SampleSidebarView} to the left sidebar, which adds its icon to the activity bar.
 */
@injectable()
export class SampleSidebarViewContribution extends AbstractViewContribution<SampleSidebarView> implements FrontendApplicationContribution {

    static readonly TOGGLE_COMMAND_ID = 'sampleSidebarView:toggle';

    constructor() {
        super({
            widgetId: SampleSidebarView.ID,
            widgetName: SampleSidebarView.LABEL,
            toggleCommandId: SampleSidebarViewContribution.TOGGLE_COMMAND_ID,
            defaultWidgetOptions: {
                area: 'left',
                rank: 1000
            }
        });
    }

    async initializeLayout(): Promise<void> {
        await this.openView({ activate: false });
    }
}

export const bindSampleSidebarView = (bind: interfaces.Bind): void => {
    bindViewContribution(bind, SampleSidebarViewContribution);
    bind(FrontendApplicationContribution).toService(SampleSidebarViewContribution);
    bind(SampleSidebarView).toSelf();
    bind(WidgetFactory).toDynamicValue(ctx => ({
        id: SampleSidebarView.ID,
        createWidget: () => ctx.container.get<SampleSidebarView>(SampleSidebarView)
    })).inSingletonScope();
};
