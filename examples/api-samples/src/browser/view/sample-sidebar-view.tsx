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

import { codicon, ReactWidget } from '@theia/core/lib/browser';
import { injectable, postConstruct } from '@theia/core/shared/inversify';
import * as React from '@theia/core/shared/react';

import '../../../src/browser/view/sample-sidebar-view.css';

/**
 * A sample widget that is contributed to the left sidebar with its own activity bar icon.
 */
@injectable()
export class SampleSidebarView extends ReactWidget {
    static readonly ID = 'sampleSidebarView';
    static readonly LABEL = 'Sample Sidebar View';

    protected clickCount = 0;

    @postConstruct()
    protected init(): void {
        this.id = SampleSidebarView.ID;
        this.title.label = SampleSidebarView.LABEL;
        this.title.caption = SampleSidebarView.LABEL;
        this.title.iconClass = codicon('star-full');
        this.title.closable = true;
        this.addClass('sample-sidebar-view');
        this.update();
    }

    protected render(): React.ReactNode {
        return (
            <div>
                <p>This view was opened from its icon in the sidebar.</p>
                <button className='theia-button' onClick={this.handleClick}>Click me</button>
                <div className='sample-sidebar-view-count'>Clicked {this.clickCount} time(s)</div>
            </div>
        );
    }

    protected handleClick = (): void => {
        this.clickCount++;
        this.update();
    };
}
