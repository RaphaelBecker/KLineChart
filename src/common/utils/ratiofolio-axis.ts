/**
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at

 * http://www.apache.org/licenses/LICENSE-2.0

 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { CustomApi } from '../../Options'
import { formatFoldDecimal, formatPrecision, formatThousands } from './format'

export type AxisLabelKind = 'price' | 'indicator'

function legacyAxisLabel (
  customApi: CustomApi,
  value: number,
  precision: number,
  thousandsSeparator: string,
  decimalFoldThreshold: number,
  shouldFormatBigNumber: boolean
): string {
  let text = formatPrecision(value, precision)
  if (shouldFormatBigNumber) {
    text = customApi.formatBigNumber(value)
  }
  return formatFoldDecimal(formatThousands(text, thousandsSeparator), decimalFoldThreshold)
}

/**
 * Ratiofolio: price and indicator labels share one magnitude formatter when
 * the chart installs it. Otherwise the previous precision path stays.
 */
export function axisLabel (
  customApi: CustomApi,
  kind: AxisLabelKind,
  value: number,
  precision: number,
  thousandsSeparator: string,
  decimalFoldThreshold: number,
  shouldFormatBigNumber: boolean
): string {
  const format = kind === 'price' ? customApi.formatPriceAxisLabel : customApi.formatIndicatorAxisLabel
  if (format !== undefined) {
    return format(value, thousandsSeparator)
  }
  return legacyAxisLabel(
    customApi,
    value,
    precision,
    thousandsSeparator,
    decimalFoldThreshold,
    shouldFormatBigNumber && kind === 'indicator'
  )
}
