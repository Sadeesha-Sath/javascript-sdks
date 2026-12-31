// Copyright 2026 The ThunderID Authors
// SPDX-License-Identifier: Apache-2.0

import {mount} from '@vue/test-utils';
import {describe, expect, it} from 'vitest';
import Typography from '../../../components/primitives/Typography';

describe('Typography (vue)', () => {
  it.each([
    ['a string', 'margin-top: 4px'],
    ['an object', {marginTop: '4px'}],
    ['an array', ['margin-top: 4px']],
  ])('applies a style given as %s together with the color', (_: string, style: unknown) => {
    const wrapper = mount(Typography, {attrs: {style}, props: {color: 'inherit'}, slots: {default: () => 'Text'}});
    const element = wrapper.element as HTMLElement;

    expect(wrapper.text()).toBe('Text');
    expect(element.style.marginTop).toBe('4px');
    expect(element.style.color).toBe('inherit');
    wrapper.unmount();
  });
});
