/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface BudgetsBudgetConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id BudgetsBudget#account_id}
  */
  readonly accountId?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn BudgetsBudget#billing_view_arn}
  */
  readonly billingViewArn?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type BudgetsBudget#budget_type}
  */
  readonly budgetType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id BudgetsBudget#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount BudgetsBudget#limit_amount}
  */
  readonly limitAmount?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit BudgetsBudget#limit_unit}
  */
  readonly limitUnit?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics BudgetsBudget#metrics}
  */
  readonly metrics?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name BudgetsBudget#name}
  */
  readonly name?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix BudgetsBudget#name_prefix}
  */
  readonly namePrefix?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all BudgetsBudget#tags_all}
  */
  readonly tagsAll?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end BudgetsBudget#time_period_end}
  */
  readonly timePeriodEnd?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start BudgetsBudget#time_period_start}
  */
  readonly timePeriodStart?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit BudgetsBudget#time_unit}
  */
  readonly timeUnit: string;
  /**
  * auto_adjust_data block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_data BudgetsBudget#auto_adjust_data}
  */
  readonly autoAdjustData?: BudgetsBudgetAutoAdjustData;
  /**
  * cost_filter block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_filter BudgetsBudget#cost_filter}
  */
  readonly costFilter?: BudgetsBudgetCostFilter[] | cdktn.IResolvable;
  /**
  * cost_types block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_types BudgetsBudget#cost_types}
  */
  readonly costTypes?: BudgetsBudgetCostTypes;
  /**
  * filter_expression block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#filter_expression BudgetsBudget#filter_expression}
  */
  readonly filterExpression?: BudgetsBudgetFilterExpression;
  /**
  * notification block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification BudgetsBudget#notification}
  */
  readonly notification?: BudgetsBudgetNotification[] | cdktn.IResolvable;
  /**
  * planned_limit block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#planned_limit BudgetsBudget#planned_limit}
  */
  readonly plannedLimit?: BudgetsBudgetPlannedLimit[] | cdktn.IResolvable;
}
export interface BudgetsBudgetAutoAdjustDataHistoricalOptions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period BudgetsBudget#budget_adjustment_period}
  */
  readonly budgetAdjustmentPeriod: number;
}

export function budgetsBudgetAutoAdjustDataHistoricalOptionsToTerraform(struct?: BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference | BudgetsBudgetAutoAdjustDataHistoricalOptions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    budget_adjustment_period: cdktn.numberToTerraform(struct!.budgetAdjustmentPeriod),
  }
}


export function budgetsBudgetAutoAdjustDataHistoricalOptionsToHclTerraform(struct?: BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference | BudgetsBudgetAutoAdjustDataHistoricalOptions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    budget_adjustment_period: {
      value: cdktn.numberToHclTerraform(struct!.budgetAdjustmentPeriod),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetAutoAdjustDataHistoricalOptions | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._budgetAdjustmentPeriod !== undefined) {
      hasAnyValues = true;
      internalValueResult.budgetAdjustmentPeriod = this._budgetAdjustmentPeriod;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetAutoAdjustDataHistoricalOptions | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._budgetAdjustmentPeriod = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._budgetAdjustmentPeriod = value.budgetAdjustmentPeriod;
    }
  }

  // budget_adjustment_period - computed: false, optional: false, required: true
  private _budgetAdjustmentPeriod?: number; 
  public get budgetAdjustmentPeriod() {
    return this.getNumberAttribute('budget_adjustment_period');
  }
  public set budgetAdjustmentPeriod(value: number) {
    this._budgetAdjustmentPeriod = value;
  }
  // Temporarily expose input value. Use with caution.
  public get budgetAdjustmentPeriodInput() {
    return this._budgetAdjustmentPeriod;
  }

  // lookback_available_periods - computed: true, optional: false, required: false
  public get lookbackAvailablePeriods() {
    return this.getNumberAttribute('lookback_available_periods');
  }
}
export interface BudgetsBudgetAutoAdjustData {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type BudgetsBudget#auto_adjust_type}
  */
  readonly autoAdjustType: string;
  /**
  * historical_options block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#historical_options BudgetsBudget#historical_options}
  */
  readonly historicalOptions?: BudgetsBudgetAutoAdjustDataHistoricalOptions;
}

export function budgetsBudgetAutoAdjustDataToTerraform(struct?: BudgetsBudgetAutoAdjustDataOutputReference | BudgetsBudgetAutoAdjustData): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auto_adjust_type: cdktn.stringToTerraform(struct!.autoAdjustType),
    historical_options: budgetsBudgetAutoAdjustDataHistoricalOptionsToTerraform(struct!.historicalOptions),
  }
}


export function budgetsBudgetAutoAdjustDataToHclTerraform(struct?: BudgetsBudgetAutoAdjustDataOutputReference | BudgetsBudgetAutoAdjustData): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auto_adjust_type: {
      value: cdktn.stringToHclTerraform(struct!.autoAdjustType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    historical_options: {
      value: budgetsBudgetAutoAdjustDataHistoricalOptionsToHclTerraform(struct!.historicalOptions),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetAutoAdjustDataHistoricalOptionsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetAutoAdjustDataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetAutoAdjustData | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._autoAdjustType !== undefined) {
      hasAnyValues = true;
      internalValueResult.autoAdjustType = this._autoAdjustType;
    }
    if (this._historicalOptions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.historicalOptions = this._historicalOptions?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetAutoAdjustData | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._autoAdjustType = undefined;
      this._historicalOptions.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._autoAdjustType = value.autoAdjustType;
      this._historicalOptions.internalValue = value.historicalOptions;
    }
  }

  // auto_adjust_type - computed: false, optional: false, required: true
  private _autoAdjustType?: string; 
  public get autoAdjustType() {
    return this.getStringAttribute('auto_adjust_type');
  }
  public set autoAdjustType(value: string) {
    this._autoAdjustType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get autoAdjustTypeInput() {
    return this._autoAdjustType;
  }

  // last_auto_adjust_time - computed: true, optional: false, required: false
  public get lastAutoAdjustTime() {
    return this.getStringAttribute('last_auto_adjust_time');
  }

  // historical_options - computed: false, optional: true, required: false
  private _historicalOptions = new BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference(this, "historical_options");
  public get historicalOptions() {
    return this._historicalOptions;
  }
  public putHistoricalOptions(value: BudgetsBudgetAutoAdjustDataHistoricalOptions) {
    this._historicalOptions.internalValue = value;
  }
  public resetHistoricalOptions() {
    this._historicalOptions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get historicalOptionsInput() {
    return this._historicalOptions.internalValue;
  }
}
export interface BudgetsBudgetCostFilter {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name BudgetsBudget#name}
  */
  readonly name: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetCostFilterToTerraform(struct?: BudgetsBudgetCostFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
    values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.values),
  }
}


export function budgetsBudgetCostFilterToHclTerraform(struct?: BudgetsBudgetCostFilter | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    values: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.values),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetCostFilterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): BudgetsBudgetCostFilter | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetCostFilter | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._values = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._values = value.values;
    }
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // values - computed: false, optional: false, required: true
  private _values?: string[]; 
  public get values() {
    return this.getListAttribute('values');
  }
  public set values(value: string[]) {
    this._values = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}

export class BudgetsBudgetCostFilterList extends cdktn.ComplexList {
  public internalValue? : BudgetsBudgetCostFilter[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): BudgetsBudgetCostFilterOutputReference {
    return new BudgetsBudgetCostFilterOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BudgetsBudgetCostTypes {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit BudgetsBudget#include_credit}
  */
  readonly includeCredit?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount BudgetsBudget#include_discount}
  */
  readonly includeDiscount?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription BudgetsBudget#include_other_subscription}
  */
  readonly includeOtherSubscription?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring BudgetsBudget#include_recurring}
  */
  readonly includeRecurring?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund BudgetsBudget#include_refund}
  */
  readonly includeRefund?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription BudgetsBudget#include_subscription}
  */
  readonly includeSubscription?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support BudgetsBudget#include_support}
  */
  readonly includeSupport?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax BudgetsBudget#include_tax}
  */
  readonly includeTax?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront BudgetsBudget#include_upfront}
  */
  readonly includeUpfront?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized BudgetsBudget#use_amortized}
  */
  readonly useAmortized?: boolean | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended BudgetsBudget#use_blended}
  */
  readonly useBlended?: boolean | cdktn.IResolvable;
}

export function budgetsBudgetCostTypesToTerraform(struct?: BudgetsBudgetCostTypesOutputReference | BudgetsBudgetCostTypes): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    include_credit: cdktn.booleanToTerraform(struct!.includeCredit),
    include_discount: cdktn.booleanToTerraform(struct!.includeDiscount),
    include_other_subscription: cdktn.booleanToTerraform(struct!.includeOtherSubscription),
    include_recurring: cdktn.booleanToTerraform(struct!.includeRecurring),
    include_refund: cdktn.booleanToTerraform(struct!.includeRefund),
    include_subscription: cdktn.booleanToTerraform(struct!.includeSubscription),
    include_support: cdktn.booleanToTerraform(struct!.includeSupport),
    include_tax: cdktn.booleanToTerraform(struct!.includeTax),
    include_upfront: cdktn.booleanToTerraform(struct!.includeUpfront),
    use_amortized: cdktn.booleanToTerraform(struct!.useAmortized),
    use_blended: cdktn.booleanToTerraform(struct!.useBlended),
  }
}


export function budgetsBudgetCostTypesToHclTerraform(struct?: BudgetsBudgetCostTypesOutputReference | BudgetsBudgetCostTypes): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    include_credit: {
      value: cdktn.booleanToHclTerraform(struct!.includeCredit),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_discount: {
      value: cdktn.booleanToHclTerraform(struct!.includeDiscount),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_other_subscription: {
      value: cdktn.booleanToHclTerraform(struct!.includeOtherSubscription),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_recurring: {
      value: cdktn.booleanToHclTerraform(struct!.includeRecurring),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_refund: {
      value: cdktn.booleanToHclTerraform(struct!.includeRefund),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_subscription: {
      value: cdktn.booleanToHclTerraform(struct!.includeSubscription),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_support: {
      value: cdktn.booleanToHclTerraform(struct!.includeSupport),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_tax: {
      value: cdktn.booleanToHclTerraform(struct!.includeTax),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    include_upfront: {
      value: cdktn.booleanToHclTerraform(struct!.includeUpfront),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    use_amortized: {
      value: cdktn.booleanToHclTerraform(struct!.useAmortized),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    use_blended: {
      value: cdktn.booleanToHclTerraform(struct!.useBlended),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetCostTypesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetCostTypes | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._includeCredit !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeCredit = this._includeCredit;
    }
    if (this._includeDiscount !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeDiscount = this._includeDiscount;
    }
    if (this._includeOtherSubscription !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeOtherSubscription = this._includeOtherSubscription;
    }
    if (this._includeRecurring !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeRecurring = this._includeRecurring;
    }
    if (this._includeRefund !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeRefund = this._includeRefund;
    }
    if (this._includeSubscription !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeSubscription = this._includeSubscription;
    }
    if (this._includeSupport !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeSupport = this._includeSupport;
    }
    if (this._includeTax !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeTax = this._includeTax;
    }
    if (this._includeUpfront !== undefined) {
      hasAnyValues = true;
      internalValueResult.includeUpfront = this._includeUpfront;
    }
    if (this._useAmortized !== undefined) {
      hasAnyValues = true;
      internalValueResult.useAmortized = this._useAmortized;
    }
    if (this._useBlended !== undefined) {
      hasAnyValues = true;
      internalValueResult.useBlended = this._useBlended;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetCostTypes | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._includeCredit = undefined;
      this._includeDiscount = undefined;
      this._includeOtherSubscription = undefined;
      this._includeRecurring = undefined;
      this._includeRefund = undefined;
      this._includeSubscription = undefined;
      this._includeSupport = undefined;
      this._includeTax = undefined;
      this._includeUpfront = undefined;
      this._useAmortized = undefined;
      this._useBlended = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._includeCredit = value.includeCredit;
      this._includeDiscount = value.includeDiscount;
      this._includeOtherSubscription = value.includeOtherSubscription;
      this._includeRecurring = value.includeRecurring;
      this._includeRefund = value.includeRefund;
      this._includeSubscription = value.includeSubscription;
      this._includeSupport = value.includeSupport;
      this._includeTax = value.includeTax;
      this._includeUpfront = value.includeUpfront;
      this._useAmortized = value.useAmortized;
      this._useBlended = value.useBlended;
    }
  }

  // include_credit - computed: false, optional: true, required: false
  private _includeCredit?: boolean | cdktn.IResolvable; 
  public get includeCredit() {
    return this.getBooleanAttribute('include_credit');
  }
  public set includeCredit(value: boolean | cdktn.IResolvable) {
    this._includeCredit = value;
  }
  public resetIncludeCredit() {
    this._includeCredit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeCreditInput() {
    return this._includeCredit;
  }

  // include_discount - computed: false, optional: true, required: false
  private _includeDiscount?: boolean | cdktn.IResolvable; 
  public get includeDiscount() {
    return this.getBooleanAttribute('include_discount');
  }
  public set includeDiscount(value: boolean | cdktn.IResolvable) {
    this._includeDiscount = value;
  }
  public resetIncludeDiscount() {
    this._includeDiscount = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeDiscountInput() {
    return this._includeDiscount;
  }

  // include_other_subscription - computed: false, optional: true, required: false
  private _includeOtherSubscription?: boolean | cdktn.IResolvable; 
  public get includeOtherSubscription() {
    return this.getBooleanAttribute('include_other_subscription');
  }
  public set includeOtherSubscription(value: boolean | cdktn.IResolvable) {
    this._includeOtherSubscription = value;
  }
  public resetIncludeOtherSubscription() {
    this._includeOtherSubscription = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeOtherSubscriptionInput() {
    return this._includeOtherSubscription;
  }

  // include_recurring - computed: false, optional: true, required: false
  private _includeRecurring?: boolean | cdktn.IResolvable; 
  public get includeRecurring() {
    return this.getBooleanAttribute('include_recurring');
  }
  public set includeRecurring(value: boolean | cdktn.IResolvable) {
    this._includeRecurring = value;
  }
  public resetIncludeRecurring() {
    this._includeRecurring = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeRecurringInput() {
    return this._includeRecurring;
  }

  // include_refund - computed: false, optional: true, required: false
  private _includeRefund?: boolean | cdktn.IResolvable; 
  public get includeRefund() {
    return this.getBooleanAttribute('include_refund');
  }
  public set includeRefund(value: boolean | cdktn.IResolvable) {
    this._includeRefund = value;
  }
  public resetIncludeRefund() {
    this._includeRefund = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeRefundInput() {
    return this._includeRefund;
  }

  // include_subscription - computed: false, optional: true, required: false
  private _includeSubscription?: boolean | cdktn.IResolvable; 
  public get includeSubscription() {
    return this.getBooleanAttribute('include_subscription');
  }
  public set includeSubscription(value: boolean | cdktn.IResolvable) {
    this._includeSubscription = value;
  }
  public resetIncludeSubscription() {
    this._includeSubscription = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeSubscriptionInput() {
    return this._includeSubscription;
  }

  // include_support - computed: false, optional: true, required: false
  private _includeSupport?: boolean | cdktn.IResolvable; 
  public get includeSupport() {
    return this.getBooleanAttribute('include_support');
  }
  public set includeSupport(value: boolean | cdktn.IResolvable) {
    this._includeSupport = value;
  }
  public resetIncludeSupport() {
    this._includeSupport = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeSupportInput() {
    return this._includeSupport;
  }

  // include_tax - computed: false, optional: true, required: false
  private _includeTax?: boolean | cdktn.IResolvable; 
  public get includeTax() {
    return this.getBooleanAttribute('include_tax');
  }
  public set includeTax(value: boolean | cdktn.IResolvable) {
    this._includeTax = value;
  }
  public resetIncludeTax() {
    this._includeTax = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeTaxInput() {
    return this._includeTax;
  }

  // include_upfront - computed: false, optional: true, required: false
  private _includeUpfront?: boolean | cdktn.IResolvable; 
  public get includeUpfront() {
    return this.getBooleanAttribute('include_upfront');
  }
  public set includeUpfront(value: boolean | cdktn.IResolvable) {
    this._includeUpfront = value;
  }
  public resetIncludeUpfront() {
    this._includeUpfront = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get includeUpfrontInput() {
    return this._includeUpfront;
  }

  // use_amortized - computed: false, optional: true, required: false
  private _useAmortized?: boolean | cdktn.IResolvable; 
  public get useAmortized() {
    return this.getBooleanAttribute('use_amortized');
  }
  public set useAmortized(value: boolean | cdktn.IResolvable) {
    this._useAmortized = value;
  }
  public resetUseAmortized() {
    this._useAmortized = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get useAmortizedInput() {
    return this._useAmortized;
  }

  // use_blended - computed: false, optional: true, required: false
  private _useBlended?: boolean | cdktn.IResolvable; 
  public get useBlended() {
    return this.getBooleanAttribute('use_blended');
  }
  public set useBlended(value: boolean | cdktn.IResolvable) {
    this._useBlended = value;
  }
  public resetUseBlended() {
    this._useBlended = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get useBlendedInput() {
    return this._useBlended;
  }
}
export interface BudgetsBudgetFilterExpressionAndAndCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndAndCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndAndCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndAndDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionAndAndDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndAndDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndAndTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndAndTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndAndTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndAndTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndAndTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndAnd {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionAndAndCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionAndAndDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionAndAndTags;
}

export function budgetsBudgetFilterExpressionAndAndToTerraform(struct?: BudgetsBudgetFilterExpressionAndAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndAndToHclTerraform(struct?: BudgetsBudgetFilterExpressionAndAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionAndDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndNotCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndNotCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndNotCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndNotDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionAndNotDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndNotDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndNotTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndNotTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndNotTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndNotTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndNotTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndNot {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionAndNotCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionAndNotDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionAndNotTags;
}

export function budgetsBudgetFilterExpressionAndNotToTerraform(struct?: BudgetsBudgetFilterExpressionOrNotOutputReference | BudgetsBudgetFilterExpressionAndNot): any {
  return budgetsBudgetFilterExpressionOrNotToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndNotToHclTerraform(struct?: BudgetsBudgetFilterExpressionOrNotOutputReference | BudgetsBudgetFilterExpressionAndNot): any {
  return budgetsBudgetFilterExpressionOrNotToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndOrCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndOrCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndOrCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndOrDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionAndOrDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndOrDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionAndOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndOrTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndOrTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndOrTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndOrTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndOrTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndOr {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionAndOrCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionAndOrDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionAndOrTags;
}

export function budgetsBudgetFilterExpressionAndOrToTerraform(struct?: BudgetsBudgetFilterExpressionAndOr | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndOrToHclTerraform(struct?: BudgetsBudgetFilterExpressionAndOr | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAndTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionAndTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionAndTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionAnd {
  /**
  * and block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and BudgetsBudget#and}
  */
  readonly and?: BudgetsBudgetFilterExpressionAndAnd[] | cdktn.IResolvable;
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionAndCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionAndDimensions;
  /**
  * not block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not BudgetsBudget#not}
  */
  readonly not?: BudgetsBudgetFilterExpressionAndNot;
  /**
  * or block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or BudgetsBudget#or}
  */
  readonly or?: BudgetsBudgetFilterExpressionAndOr[] | cdktn.IResolvable;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionAndTags;
}

export function budgetsBudgetFilterExpressionAndToTerraform(struct?: BudgetsBudgetFilterExpressionAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrToTerraform(struct);
}

export function budgetsBudgetFilterExpressionAndToHclTerraform(struct?: BudgetsBudgetFilterExpressionAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionDimensions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    match_options: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.matchOptions),
    values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.values),
  }
}


export function budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionDimensions): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    match_options: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.matchOptions),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    values: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.values),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionDimensionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetFilterExpressionDimensions | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._matchOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.matchOptions = this._matchOptions;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpressionDimensions | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._key = undefined;
      this._matchOptions = undefined;
      this._values = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._key = value.key;
      this._matchOptions = value.matchOptions;
      this._values = value.values;
    }
  }

  // key - computed: false, optional: false, required: true
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // match_options - computed: false, optional: true, required: false
  private _matchOptions?: string[]; 
  public get matchOptions() {
    return this.getListAttribute('match_options');
  }
  public set matchOptions(value: string[]) {
    this._matchOptions = value;
  }
  public resetMatchOptions() {
    this._matchOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get matchOptionsInput() {
    return this._matchOptions;
  }

  // values - computed: false, optional: false, required: true
  private _values?: string[]; 
  public get values() {
    return this.getListAttribute('values');
  }
  public set values(value: string[]) {
    this._values = value;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}
export interface BudgetsBudgetFilterExpressionNotAndCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotAndCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotAndCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotAndDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionNotAndDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotAndDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotAndTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotAndTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotAndTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotAndTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotAndTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotAnd {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionNotAndCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionNotAndDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionNotAndTags;
}

export function budgetsBudgetFilterExpressionNotAndToTerraform(struct?: BudgetsBudgetFilterExpressionNotAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotAndToHclTerraform(struct?: BudgetsBudgetFilterExpressionNotAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionNotDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotNotCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotNotCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotNotCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotNotDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionNotNotDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotNotDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotNotTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotNotTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotNotTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotNotTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotNotTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotNot {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionNotNotCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionNotNotDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionNotNotTags;
}

export function budgetsBudgetFilterExpressionNotNotToTerraform(struct?: BudgetsBudgetFilterExpressionOrNotOutputReference | BudgetsBudgetFilterExpressionNotNot): any {
  return budgetsBudgetFilterExpressionOrNotToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotNotToHclTerraform(struct?: BudgetsBudgetFilterExpressionOrNotOutputReference | BudgetsBudgetFilterExpressionNotNot): any {
  return budgetsBudgetFilterExpressionOrNotToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotOrCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotOrCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotOrCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotOrDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionNotOrDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotOrDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionNotOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotOrTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotOrTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotOrTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotOrTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotOrTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotOr {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionNotOrCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionNotOrDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionNotOrTags;
}

export function budgetsBudgetFilterExpressionNotOrToTerraform(struct?: BudgetsBudgetFilterExpressionNotOr | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotOrToHclTerraform(struct?: BudgetsBudgetFilterExpressionNotOr | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNotTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionNotTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionNotTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionNotTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionNot {
  /**
  * and block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and BudgetsBudget#and}
  */
  readonly and?: BudgetsBudgetFilterExpressionNotAnd[] | cdktn.IResolvable;
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionNotCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionNotDimensions;
  /**
  * not block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not BudgetsBudget#not}
  */
  readonly not?: BudgetsBudgetFilterExpressionNotNot;
  /**
  * or block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or BudgetsBudget#or}
  */
  readonly or?: BudgetsBudgetFilterExpressionNotOr[] | cdktn.IResolvable;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionNotTags;
}

export function budgetsBudgetFilterExpressionNotToTerraform(struct?: BudgetsBudgetFilterExpressionNotOutputReference | BudgetsBudgetFilterExpressionNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    and: cdktn.listMapper(budgetsBudgetFilterExpressionOrOrToTerraform, true)(struct!.and),
    cost_categories: budgetsBudgetFilterExpressionTagsToTerraform(struct!.costCategories),
    dimensions: budgetsBudgetFilterExpressionDimensionsToTerraform(struct!.dimensions),
    not: budgetsBudgetFilterExpressionOrNotToTerraform(struct!.not),
    or: cdktn.listMapper(budgetsBudgetFilterExpressionOrOrToTerraform, true)(struct!.or),
    tags: budgetsBudgetFilterExpressionTagsToTerraform(struct!.tags),
  }
}


export function budgetsBudgetFilterExpressionNotToHclTerraform(struct?: BudgetsBudgetFilterExpressionNotOutputReference | BudgetsBudgetFilterExpressionNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    and: {
      value: cdktn.listMapperHcl(budgetsBudgetFilterExpressionOrOrToHclTerraform, true)(struct!.and),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrOrList",
    },
    cost_categories: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.costCategories),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
    dimensions: {
      value: budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct!.dimensions),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionDimensionsList",
    },
    not: {
      value: budgetsBudgetFilterExpressionOrNotToHclTerraform(struct!.not),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrNotList",
    },
    or: {
      value: cdktn.listMapperHcl(budgetsBudgetFilterExpressionOrOrToHclTerraform, true)(struct!.or),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrOrList",
    },
    tags: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.tags),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionNotOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetFilterExpressionNot | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._and?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.and = this._and?.internalValue;
    }
    if (this._costCategories?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.costCategories = this._costCategories?.internalValue;
    }
    if (this._dimensions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimensions = this._dimensions?.internalValue;
    }
    if (this._not?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.not = this._not?.internalValue;
    }
    if (this._or?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.or = this._or?.internalValue;
    }
    if (this._tags?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpressionNot | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._and.internalValue = undefined;
      this._costCategories.internalValue = undefined;
      this._dimensions.internalValue = undefined;
      this._not.internalValue = undefined;
      this._or.internalValue = undefined;
      this._tags.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._and.internalValue = value.and;
      this._costCategories.internalValue = value.costCategories;
      this._dimensions.internalValue = value.dimensions;
      this._not.internalValue = value.not;
      this._or.internalValue = value.or;
      this._tags.internalValue = value.tags;
    }
  }

  // and - computed: false, optional: true, required: false
  private _and = new BudgetsBudgetFilterExpressionOrOrList(this, "and", false);
  public get and() {
    return this._and;
  }
  public putAnd(value: BudgetsBudgetFilterExpressionNotAnd[] | cdktn.IResolvable) {
    this._and.internalValue = value;
  }
  public resetAnd() {
    this._and.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get andInput(): BudgetsBudgetFilterExpressionNotAnd[] | cdktn.IResolvable | undefined {
    return this._and.internalValue;
  }

  // cost_categories - computed: false, optional: true, required: false
  private _costCategories = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "cost_categories");
  public get costCategories() {
    return this._costCategories;
  }
  public putCostCategories(value: BudgetsBudgetFilterExpressionNotCostCategories) {
    this._costCategories.internalValue = value;
  }
  public resetCostCategories() {
    this._costCategories.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costCategoriesInput(): BudgetsBudgetFilterExpressionNotCostCategories | undefined {
    return this._costCategories.internalValue;
  }

  // dimensions - computed: false, optional: true, required: false
  private _dimensions = new BudgetsBudgetFilterExpressionDimensionsOutputReference(this, "dimensions");
  public get dimensions() {
    return this._dimensions;
  }
  public putDimensions(value: BudgetsBudgetFilterExpressionNotDimensions) {
    this._dimensions.internalValue = value;
  }
  public resetDimensions() {
    this._dimensions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionsInput(): BudgetsBudgetFilterExpressionNotDimensions | undefined {
    return this._dimensions.internalValue;
  }

  // not - computed: false, optional: true, required: false
  private _not = new BudgetsBudgetFilterExpressionOrNotOutputReference(this, "not");
  public get not() {
    return this._not;
  }
  public putNot(value: BudgetsBudgetFilterExpressionNotNot) {
    this._not.internalValue = value;
  }
  public resetNot() {
    this._not.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notInput(): BudgetsBudgetFilterExpressionNotNot | undefined {
    return this._not.internalValue;
  }

  // or - computed: false, optional: true, required: false
  private _or = new BudgetsBudgetFilterExpressionOrOrList(this, "or", false);
  public get or() {
    return this._or;
  }
  public putOr(value: BudgetsBudgetFilterExpressionNotOr[] | cdktn.IResolvable) {
    this._or.internalValue = value;
  }
  public resetOr() {
    this._or.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orInput(): BudgetsBudgetFilterExpressionNotOr[] | cdktn.IResolvable | undefined {
    return this._or.internalValue;
  }

  // tags - computed: false, optional: true, required: false
  private _tags = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "tags");
  public get tags() {
    return this._tags;
  }
  public putTags(value: BudgetsBudgetFilterExpressionNotTags) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput(): BudgetsBudgetFilterExpressionNotTags | undefined {
    return this._tags.internalValue;
  }
}
export interface BudgetsBudgetFilterExpressionOrAndCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrAndCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrAndCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrAndCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrAndDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionOrAndDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrAndDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrAndDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrAndTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrAndTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrAndTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrAndTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrAndTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrAnd {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionOrAndCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionOrAndDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionOrAndTags;
}

export function budgetsBudgetFilterExpressionOrAndToTerraform(struct?: BudgetsBudgetFilterExpressionOrAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrAndToHclTerraform(struct?: BudgetsBudgetFilterExpressionOrAnd | cdktn.IResolvable): any {
  return budgetsBudgetFilterExpressionOrOrToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionOrDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrNotCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrNotCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrNotCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrNotCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrNotDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionOrNotDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrNotDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrNotDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrNotTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrNotTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrNotTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrNotTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrNotTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrNot {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionOrNotCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionOrNotDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionOrNotTags;
}

export function budgetsBudgetFilterExpressionOrNotToTerraform(struct?: BudgetsBudgetFilterExpressionOrNotOutputReference | BudgetsBudgetFilterExpressionOrNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cost_categories: budgetsBudgetFilterExpressionTagsToTerraform(struct!.costCategories),
    dimensions: budgetsBudgetFilterExpressionDimensionsToTerraform(struct!.dimensions),
    tags: budgetsBudgetFilterExpressionTagsToTerraform(struct!.tags),
  }
}


export function budgetsBudgetFilterExpressionOrNotToHclTerraform(struct?: BudgetsBudgetFilterExpressionOrNotOutputReference | BudgetsBudgetFilterExpressionOrNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cost_categories: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.costCategories),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
    dimensions: {
      value: budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct!.dimensions),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionDimensionsList",
    },
    tags: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.tags),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionOrNotOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetFilterExpressionOrNot | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._costCategories?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.costCategories = this._costCategories?.internalValue;
    }
    if (this._dimensions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimensions = this._dimensions?.internalValue;
    }
    if (this._tags?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpressionOrNot | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._costCategories.internalValue = undefined;
      this._dimensions.internalValue = undefined;
      this._tags.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._costCategories.internalValue = value.costCategories;
      this._dimensions.internalValue = value.dimensions;
      this._tags.internalValue = value.tags;
    }
  }

  // cost_categories - computed: false, optional: true, required: false
  private _costCategories = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "cost_categories");
  public get costCategories() {
    return this._costCategories;
  }
  public putCostCategories(value: BudgetsBudgetFilterExpressionOrNotCostCategories) {
    this._costCategories.internalValue = value;
  }
  public resetCostCategories() {
    this._costCategories.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costCategoriesInput(): BudgetsBudgetFilterExpressionOrNotCostCategories | undefined {
    return this._costCategories.internalValue;
  }

  // dimensions - computed: false, optional: true, required: false
  private _dimensions = new BudgetsBudgetFilterExpressionDimensionsOutputReference(this, "dimensions");
  public get dimensions() {
    return this._dimensions;
  }
  public putDimensions(value: BudgetsBudgetFilterExpressionOrNotDimensions) {
    this._dimensions.internalValue = value;
  }
  public resetDimensions() {
    this._dimensions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionsInput(): BudgetsBudgetFilterExpressionOrNotDimensions | undefined {
    return this._dimensions.internalValue;
  }

  // tags - computed: false, optional: true, required: false
  private _tags = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "tags");
  public get tags() {
    return this._tags;
  }
  public putTags(value: BudgetsBudgetFilterExpressionOrNotTags) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput(): BudgetsBudgetFilterExpressionOrNotTags | undefined {
    return this._tags.internalValue;
  }
}
export interface BudgetsBudgetFilterExpressionOrOrCostCategories {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrOrCostCategoriesToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrOrCostCategoriesToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrOrCostCategories): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrOrDimensions {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values: string[];
}

export function budgetsBudgetFilterExpressionOrOrDimensionsToTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrOrDimensionsToHclTerraform(struct?: BudgetsBudgetFilterExpressionDimensionsOutputReference | BudgetsBudgetFilterExpressionOrOrDimensions): any {
  return budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrOrTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrOrTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrOrTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrOrTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrOrTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOrOr {
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionOrOrCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionOrOrDimensions;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionOrOrTags;
}

export function budgetsBudgetFilterExpressionOrOrToTerraform(struct?: BudgetsBudgetFilterExpressionOrOr | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cost_categories: budgetsBudgetFilterExpressionTagsToTerraform(struct!.costCategories),
    dimensions: budgetsBudgetFilterExpressionDimensionsToTerraform(struct!.dimensions),
    tags: budgetsBudgetFilterExpressionTagsToTerraform(struct!.tags),
  }
}


export function budgetsBudgetFilterExpressionOrOrToHclTerraform(struct?: BudgetsBudgetFilterExpressionOrOr | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cost_categories: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.costCategories),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
    dimensions: {
      value: budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct!.dimensions),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionDimensionsList",
    },
    tags: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.tags),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionOrOrOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): BudgetsBudgetFilterExpressionOrOr | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._costCategories?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.costCategories = this._costCategories?.internalValue;
    }
    if (this._dimensions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimensions = this._dimensions?.internalValue;
    }
    if (this._tags?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpressionOrOr | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._costCategories.internalValue = undefined;
      this._dimensions.internalValue = undefined;
      this._tags.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._costCategories.internalValue = value.costCategories;
      this._dimensions.internalValue = value.dimensions;
      this._tags.internalValue = value.tags;
    }
  }

  // cost_categories - computed: false, optional: true, required: false
  private _costCategories = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "cost_categories");
  public get costCategories() {
    return this._costCategories;
  }
  public putCostCategories(value: BudgetsBudgetFilterExpressionOrOrCostCategories) {
    this._costCategories.internalValue = value;
  }
  public resetCostCategories() {
    this._costCategories.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costCategoriesInput(): BudgetsBudgetFilterExpressionOrOrCostCategories | undefined {
    return this._costCategories.internalValue;
  }

  // dimensions - computed: false, optional: true, required: false
  private _dimensions = new BudgetsBudgetFilterExpressionDimensionsOutputReference(this, "dimensions");
  public get dimensions() {
    return this._dimensions;
  }
  public putDimensions(value: BudgetsBudgetFilterExpressionOrOrDimensions) {
    this._dimensions.internalValue = value;
  }
  public resetDimensions() {
    this._dimensions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionsInput(): BudgetsBudgetFilterExpressionOrOrDimensions | undefined {
    return this._dimensions.internalValue;
  }

  // tags - computed: false, optional: true, required: false
  private _tags = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "tags");
  public get tags() {
    return this._tags;
  }
  public putTags(value: BudgetsBudgetFilterExpressionOrOrTags) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput(): BudgetsBudgetFilterExpressionOrOrTags | undefined {
    return this._tags.internalValue;
  }
}

export class BudgetsBudgetFilterExpressionOrOrList extends cdktn.ComplexList {
  public internalValue? : BudgetsBudgetFilterExpressionOrOr[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): BudgetsBudgetFilterExpressionOrOrOutputReference {
    return new BudgetsBudgetFilterExpressionOrOrOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BudgetsBudgetFilterExpressionOrTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionOrTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrTags): any {
  return budgetsBudgetFilterExpressionTagsToTerraform(struct);
}

export function budgetsBudgetFilterExpressionOrTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionOrTags): any {
  return budgetsBudgetFilterExpressionTagsToHclTerraform(struct);
}
export interface BudgetsBudgetFilterExpressionOr {
  /**
  * and block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and BudgetsBudget#and}
  */
  readonly and?: BudgetsBudgetFilterExpressionOrAnd[] | cdktn.IResolvable;
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionOrCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionOrDimensions;
  /**
  * not block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not BudgetsBudget#not}
  */
  readonly not?: BudgetsBudgetFilterExpressionOrNot;
  /**
  * or block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or BudgetsBudget#or}
  */
  readonly or?: BudgetsBudgetFilterExpressionOrOr[] | cdktn.IResolvable;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionOrTags;
}

export function budgetsBudgetFilterExpressionOrToTerraform(struct?: BudgetsBudgetFilterExpressionOr | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    and: cdktn.listMapper(budgetsBudgetFilterExpressionOrOrToTerraform, true)(struct!.and),
    cost_categories: budgetsBudgetFilterExpressionTagsToTerraform(struct!.costCategories),
    dimensions: budgetsBudgetFilterExpressionDimensionsToTerraform(struct!.dimensions),
    not: budgetsBudgetFilterExpressionOrNotToTerraform(struct!.not),
    or: cdktn.listMapper(budgetsBudgetFilterExpressionOrOrToTerraform, true)(struct!.or),
    tags: budgetsBudgetFilterExpressionTagsToTerraform(struct!.tags),
  }
}


export function budgetsBudgetFilterExpressionOrToHclTerraform(struct?: BudgetsBudgetFilterExpressionOr | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    and: {
      value: cdktn.listMapperHcl(budgetsBudgetFilterExpressionOrOrToHclTerraform, true)(struct!.and),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrOrList",
    },
    cost_categories: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.costCategories),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
    dimensions: {
      value: budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct!.dimensions),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionDimensionsList",
    },
    not: {
      value: budgetsBudgetFilterExpressionOrNotToHclTerraform(struct!.not),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrNotList",
    },
    or: {
      value: cdktn.listMapperHcl(budgetsBudgetFilterExpressionOrOrToHclTerraform, true)(struct!.or),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrOrList",
    },
    tags: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.tags),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionOrOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): BudgetsBudgetFilterExpressionOr | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._and?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.and = this._and?.internalValue;
    }
    if (this._costCategories?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.costCategories = this._costCategories?.internalValue;
    }
    if (this._dimensions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimensions = this._dimensions?.internalValue;
    }
    if (this._not?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.not = this._not?.internalValue;
    }
    if (this._or?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.or = this._or?.internalValue;
    }
    if (this._tags?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpressionOr | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._and.internalValue = undefined;
      this._costCategories.internalValue = undefined;
      this._dimensions.internalValue = undefined;
      this._not.internalValue = undefined;
      this._or.internalValue = undefined;
      this._tags.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._and.internalValue = value.and;
      this._costCategories.internalValue = value.costCategories;
      this._dimensions.internalValue = value.dimensions;
      this._not.internalValue = value.not;
      this._or.internalValue = value.or;
      this._tags.internalValue = value.tags;
    }
  }

  // and - computed: false, optional: true, required: false
  private _and = new BudgetsBudgetFilterExpressionOrOrList(this, "and", false);
  public get and() {
    return this._and;
  }
  public putAnd(value: BudgetsBudgetFilterExpressionOrAnd[] | cdktn.IResolvable) {
    this._and.internalValue = value;
  }
  public resetAnd() {
    this._and.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get andInput(): BudgetsBudgetFilterExpressionOrAnd[] | cdktn.IResolvable | undefined {
    return this._and.internalValue;
  }

  // cost_categories - computed: false, optional: true, required: false
  private _costCategories = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "cost_categories");
  public get costCategories() {
    return this._costCategories;
  }
  public putCostCategories(value: BudgetsBudgetFilterExpressionOrCostCategories) {
    this._costCategories.internalValue = value;
  }
  public resetCostCategories() {
    this._costCategories.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costCategoriesInput(): BudgetsBudgetFilterExpressionOrCostCategories | undefined {
    return this._costCategories.internalValue;
  }

  // dimensions - computed: false, optional: true, required: false
  private _dimensions = new BudgetsBudgetFilterExpressionDimensionsOutputReference(this, "dimensions");
  public get dimensions() {
    return this._dimensions;
  }
  public putDimensions(value: BudgetsBudgetFilterExpressionOrDimensions) {
    this._dimensions.internalValue = value;
  }
  public resetDimensions() {
    this._dimensions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionsInput(): BudgetsBudgetFilterExpressionOrDimensions | undefined {
    return this._dimensions.internalValue;
  }

  // not - computed: false, optional: true, required: false
  private _not = new BudgetsBudgetFilterExpressionOrNotOutputReference(this, "not");
  public get not() {
    return this._not;
  }
  public putNot(value: BudgetsBudgetFilterExpressionOrNot) {
    this._not.internalValue = value;
  }
  public resetNot() {
    this._not.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notInput() {
    return this._not.internalValue;
  }

  // or - computed: false, optional: true, required: false
  private _or = new BudgetsBudgetFilterExpressionOrOrList(this, "or", false);
  public get or() {
    return this._or;
  }
  public putOr(value: BudgetsBudgetFilterExpressionOrOr[] | cdktn.IResolvable) {
    this._or.internalValue = value;
  }
  public resetOr() {
    this._or.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orInput() {
    return this._or.internalValue;
  }

  // tags - computed: false, optional: true, required: false
  private _tags = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "tags");
  public get tags() {
    return this._tags;
  }
  public putTags(value: BudgetsBudgetFilterExpressionOrTags) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput(): BudgetsBudgetFilterExpressionOrTags | undefined {
    return this._tags.internalValue;
  }
}

export class BudgetsBudgetFilterExpressionOrList extends cdktn.ComplexList {
  public internalValue? : BudgetsBudgetFilterExpressionOr[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): BudgetsBudgetFilterExpressionOrOutputReference {
    return new BudgetsBudgetFilterExpressionOrOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BudgetsBudgetFilterExpressionTags {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key BudgetsBudget#key}
  */
  readonly key?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options BudgetsBudget#match_options}
  */
  readonly matchOptions?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values BudgetsBudget#values}
  */
  readonly values?: string[];
}

export function budgetsBudgetFilterExpressionTagsToTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    key: cdktn.stringToTerraform(struct!.key),
    match_options: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.matchOptions),
    values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.values),
  }
}


export function budgetsBudgetFilterExpressionTagsToHclTerraform(struct?: BudgetsBudgetFilterExpressionTagsOutputReference | BudgetsBudgetFilterExpressionTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    key: {
      value: cdktn.stringToHclTerraform(struct!.key),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    match_options: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.matchOptions),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    values: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.values),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionTagsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetFilterExpressionTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._key !== undefined) {
      hasAnyValues = true;
      internalValueResult.key = this._key;
    }
    if (this._matchOptions !== undefined) {
      hasAnyValues = true;
      internalValueResult.matchOptions = this._matchOptions;
    }
    if (this._values !== undefined) {
      hasAnyValues = true;
      internalValueResult.values = this._values;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpressionTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._key = undefined;
      this._matchOptions = undefined;
      this._values = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._key = value.key;
      this._matchOptions = value.matchOptions;
      this._values = value.values;
    }
  }

  // key - computed: false, optional: true, required: false
  private _key?: string; 
  public get key() {
    return this.getStringAttribute('key');
  }
  public set key(value: string) {
    this._key = value;
  }
  public resetKey() {
    this._key = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyInput() {
    return this._key;
  }

  // match_options - computed: false, optional: true, required: false
  private _matchOptions?: string[]; 
  public get matchOptions() {
    return this.getListAttribute('match_options');
  }
  public set matchOptions(value: string[]) {
    this._matchOptions = value;
  }
  public resetMatchOptions() {
    this._matchOptions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get matchOptionsInput() {
    return this._matchOptions;
  }

  // values - computed: false, optional: true, required: false
  private _values?: string[]; 
  public get values() {
    return this.getListAttribute('values');
  }
  public set values(value: string[]) {
    this._values = value;
  }
  public resetValues() {
    this._values = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valuesInput() {
    return this._values;
  }
}
export interface BudgetsBudgetFilterExpression {
  /**
  * and block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and BudgetsBudget#and}
  */
  readonly and?: BudgetsBudgetFilterExpressionAnd[] | cdktn.IResolvable;
  /**
  * cost_categories block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories BudgetsBudget#cost_categories}
  */
  readonly costCategories?: BudgetsBudgetFilterExpressionCostCategories;
  /**
  * dimensions block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions BudgetsBudget#dimensions}
  */
  readonly dimensions?: BudgetsBudgetFilterExpressionDimensions;
  /**
  * not block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not BudgetsBudget#not}
  */
  readonly not?: BudgetsBudgetFilterExpressionNot;
  /**
  * or block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or BudgetsBudget#or}
  */
  readonly or?: BudgetsBudgetFilterExpressionOr[] | cdktn.IResolvable;
  /**
  * tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags BudgetsBudget#tags}
  */
  readonly tags?: BudgetsBudgetFilterExpressionTags;
}

export function budgetsBudgetFilterExpressionToTerraform(struct?: BudgetsBudgetFilterExpressionOutputReference | BudgetsBudgetFilterExpression): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    and: cdktn.listMapper(budgetsBudgetFilterExpressionOrToTerraform, true)(struct!.and),
    cost_categories: budgetsBudgetFilterExpressionTagsToTerraform(struct!.costCategories),
    dimensions: budgetsBudgetFilterExpressionDimensionsToTerraform(struct!.dimensions),
    not: budgetsBudgetFilterExpressionNotToTerraform(struct!.not),
    or: cdktn.listMapper(budgetsBudgetFilterExpressionOrToTerraform, true)(struct!.or),
    tags: budgetsBudgetFilterExpressionTagsToTerraform(struct!.tags),
  }
}


export function budgetsBudgetFilterExpressionToHclTerraform(struct?: BudgetsBudgetFilterExpressionOutputReference | BudgetsBudgetFilterExpression): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    and: {
      value: cdktn.listMapperHcl(budgetsBudgetFilterExpressionOrToHclTerraform, true)(struct!.and),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrList",
    },
    cost_categories: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.costCategories),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
    dimensions: {
      value: budgetsBudgetFilterExpressionDimensionsToHclTerraform(struct!.dimensions),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionDimensionsList",
    },
    not: {
      value: budgetsBudgetFilterExpressionNotToHclTerraform(struct!.not),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionNotList",
    },
    or: {
      value: cdktn.listMapperHcl(budgetsBudgetFilterExpressionOrToHclTerraform, true)(struct!.or),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionOrList",
    },
    tags: {
      value: budgetsBudgetFilterExpressionTagsToHclTerraform(struct!.tags),
      isBlock: true,
      type: "list",
      storageClassType: "BudgetsBudgetFilterExpressionTagsList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetFilterExpressionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false, 0);
  }

  public get internalValue(): BudgetsBudgetFilterExpression | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._and?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.and = this._and?.internalValue;
    }
    if (this._costCategories?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.costCategories = this._costCategories?.internalValue;
    }
    if (this._dimensions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.dimensions = this._dimensions?.internalValue;
    }
    if (this._not?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.not = this._not?.internalValue;
    }
    if (this._or?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.or = this._or?.internalValue;
    }
    if (this._tags?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.tags = this._tags?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetFilterExpression | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this._and.internalValue = undefined;
      this._costCategories.internalValue = undefined;
      this._dimensions.internalValue = undefined;
      this._not.internalValue = undefined;
      this._or.internalValue = undefined;
      this._tags.internalValue = undefined;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this._and.internalValue = value.and;
      this._costCategories.internalValue = value.costCategories;
      this._dimensions.internalValue = value.dimensions;
      this._not.internalValue = value.not;
      this._or.internalValue = value.or;
      this._tags.internalValue = value.tags;
    }
  }

  // and - computed: false, optional: true, required: false
  private _and = new BudgetsBudgetFilterExpressionOrList(this, "and", false);
  public get and() {
    return this._and;
  }
  public putAnd(value: BudgetsBudgetFilterExpressionAnd[] | cdktn.IResolvable) {
    this._and.internalValue = value;
  }
  public resetAnd() {
    this._and.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get andInput(): BudgetsBudgetFilterExpressionAnd[] | cdktn.IResolvable | undefined {
    return this._and.internalValue;
  }

  // cost_categories - computed: false, optional: true, required: false
  private _costCategories = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "cost_categories");
  public get costCategories() {
    return this._costCategories;
  }
  public putCostCategories(value: BudgetsBudgetFilterExpressionCostCategories) {
    this._costCategories.internalValue = value;
  }
  public resetCostCategories() {
    this._costCategories.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costCategoriesInput(): BudgetsBudgetFilterExpressionCostCategories | undefined {
    return this._costCategories.internalValue;
  }

  // dimensions - computed: false, optional: true, required: false
  private _dimensions = new BudgetsBudgetFilterExpressionDimensionsOutputReference(this, "dimensions");
  public get dimensions() {
    return this._dimensions;
  }
  public putDimensions(value: BudgetsBudgetFilterExpressionDimensions) {
    this._dimensions.internalValue = value;
  }
  public resetDimensions() {
    this._dimensions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dimensionsInput() {
    return this._dimensions.internalValue;
  }

  // not - computed: false, optional: true, required: false
  private _not = new BudgetsBudgetFilterExpressionNotOutputReference(this, "not");
  public get not() {
    return this._not;
  }
  public putNot(value: BudgetsBudgetFilterExpressionNot) {
    this._not.internalValue = value;
  }
  public resetNot() {
    this._not.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notInput() {
    return this._not.internalValue;
  }

  // or - computed: false, optional: true, required: false
  private _or = new BudgetsBudgetFilterExpressionOrList(this, "or", false);
  public get or() {
    return this._or;
  }
  public putOr(value: BudgetsBudgetFilterExpressionOr[] | cdktn.IResolvable) {
    this._or.internalValue = value;
  }
  public resetOr() {
    this._or.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orInput() {
    return this._or.internalValue;
  }

  // tags - computed: false, optional: true, required: false
  private _tags = new BudgetsBudgetFilterExpressionTagsOutputReference(this, "tags");
  public get tags() {
    return this._tags;
  }
  public putTags(value: BudgetsBudgetFilterExpressionTags) {
    this._tags.internalValue = value;
  }
  public resetTags() {
    this._tags.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags.internalValue;
  }
}
export interface BudgetsBudgetNotification {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator BudgetsBudget#comparison_operator}
  */
  readonly comparisonOperator: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type BudgetsBudget#notification_type}
  */
  readonly notificationType: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses BudgetsBudget#subscriber_email_addresses}
  */
  readonly subscriberEmailAddresses?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns BudgetsBudget#subscriber_sns_topic_arns}
  */
  readonly subscriberSnsTopicArns?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold BudgetsBudget#threshold}
  */
  readonly threshold: number;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type BudgetsBudget#threshold_type}
  */
  readonly thresholdType: string;
}

export function budgetsBudgetNotificationToTerraform(struct?: BudgetsBudgetNotification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    comparison_operator: cdktn.stringToTerraform(struct!.comparisonOperator),
    notification_type: cdktn.stringToTerraform(struct!.notificationType),
    subscriber_email_addresses: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.subscriberEmailAddresses),
    subscriber_sns_topic_arns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.subscriberSnsTopicArns),
    threshold: cdktn.numberToTerraform(struct!.threshold),
    threshold_type: cdktn.stringToTerraform(struct!.thresholdType),
  }
}


export function budgetsBudgetNotificationToHclTerraform(struct?: BudgetsBudgetNotification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    comparison_operator: {
      value: cdktn.stringToHclTerraform(struct!.comparisonOperator),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    notification_type: {
      value: cdktn.stringToHclTerraform(struct!.notificationType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    subscriber_email_addresses: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.subscriberEmailAddresses),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    subscriber_sns_topic_arns: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.subscriberSnsTopicArns),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    threshold: {
      value: cdktn.numberToHclTerraform(struct!.threshold),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    threshold_type: {
      value: cdktn.stringToHclTerraform(struct!.thresholdType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetNotificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): BudgetsBudgetNotification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._comparisonOperator !== undefined) {
      hasAnyValues = true;
      internalValueResult.comparisonOperator = this._comparisonOperator;
    }
    if (this._notificationType !== undefined) {
      hasAnyValues = true;
      internalValueResult.notificationType = this._notificationType;
    }
    if (this._subscriberEmailAddresses !== undefined) {
      hasAnyValues = true;
      internalValueResult.subscriberEmailAddresses = this._subscriberEmailAddresses;
    }
    if (this._subscriberSnsTopicArns !== undefined) {
      hasAnyValues = true;
      internalValueResult.subscriberSnsTopicArns = this._subscriberSnsTopicArns;
    }
    if (this._threshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.threshold = this._threshold;
    }
    if (this._thresholdType !== undefined) {
      hasAnyValues = true;
      internalValueResult.thresholdType = this._thresholdType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetNotification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._comparisonOperator = undefined;
      this._notificationType = undefined;
      this._subscriberEmailAddresses = undefined;
      this._subscriberSnsTopicArns = undefined;
      this._threshold = undefined;
      this._thresholdType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._comparisonOperator = value.comparisonOperator;
      this._notificationType = value.notificationType;
      this._subscriberEmailAddresses = value.subscriberEmailAddresses;
      this._subscriberSnsTopicArns = value.subscriberSnsTopicArns;
      this._threshold = value.threshold;
      this._thresholdType = value.thresholdType;
    }
  }

  // comparison_operator - computed: false, optional: false, required: true
  private _comparisonOperator?: string; 
  public get comparisonOperator() {
    return this.getStringAttribute('comparison_operator');
  }
  public set comparisonOperator(value: string) {
    this._comparisonOperator = value;
  }
  // Temporarily expose input value. Use with caution.
  public get comparisonOperatorInput() {
    return this._comparisonOperator;
  }

  // notification_type - computed: false, optional: false, required: true
  private _notificationType?: string; 
  public get notificationType() {
    return this.getStringAttribute('notification_type');
  }
  public set notificationType(value: string) {
    this._notificationType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get notificationTypeInput() {
    return this._notificationType;
  }

  // subscriber_email_addresses - computed: false, optional: true, required: false
  private _subscriberEmailAddresses?: string[]; 
  public get subscriberEmailAddresses() {
    return cdktn.Fn.tolist(this.getListAttribute('subscriber_email_addresses'));
  }
  public set subscriberEmailAddresses(value: string[]) {
    this._subscriberEmailAddresses = value;
  }
  public resetSubscriberEmailAddresses() {
    this._subscriberEmailAddresses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subscriberEmailAddressesInput() {
    return this._subscriberEmailAddresses;
  }

  // subscriber_sns_topic_arns - computed: false, optional: true, required: false
  private _subscriberSnsTopicArns?: string[]; 
  public get subscriberSnsTopicArns() {
    return cdktn.Fn.tolist(this.getListAttribute('subscriber_sns_topic_arns'));
  }
  public set subscriberSnsTopicArns(value: string[]) {
    this._subscriberSnsTopicArns = value;
  }
  public resetSubscriberSnsTopicArns() {
    this._subscriberSnsTopicArns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subscriberSnsTopicArnsInput() {
    return this._subscriberSnsTopicArns;
  }

  // threshold - computed: false, optional: false, required: true
  private _threshold?: number; 
  public get threshold() {
    return this.getNumberAttribute('threshold');
  }
  public set threshold(value: number) {
    this._threshold = value;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdInput() {
    return this._threshold;
  }

  // threshold_type - computed: false, optional: false, required: true
  private _thresholdType?: string; 
  public get thresholdType() {
    return this.getStringAttribute('threshold_type');
  }
  public set thresholdType(value: string) {
    this._thresholdType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get thresholdTypeInput() {
    return this._thresholdType;
  }
}

export class BudgetsBudgetNotificationList extends cdktn.ComplexList {
  public internalValue? : BudgetsBudgetNotification[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): BudgetsBudgetNotificationOutputReference {
    return new BudgetsBudgetNotificationOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface BudgetsBudgetPlannedLimit {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount BudgetsBudget#amount}
  */
  readonly amount: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time BudgetsBudget#start_time}
  */
  readonly startTime: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit BudgetsBudget#unit}
  */
  readonly unit: string;
}

export function budgetsBudgetPlannedLimitToTerraform(struct?: BudgetsBudgetPlannedLimit | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    amount: cdktn.stringToTerraform(struct!.amount),
    start_time: cdktn.stringToTerraform(struct!.startTime),
    unit: cdktn.stringToTerraform(struct!.unit),
  }
}


export function budgetsBudgetPlannedLimitToHclTerraform(struct?: BudgetsBudgetPlannedLimit | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    amount: {
      value: cdktn.stringToHclTerraform(struct!.amount),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    start_time: {
      value: cdktn.stringToHclTerraform(struct!.startTime),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    unit: {
      value: cdktn.stringToHclTerraform(struct!.unit),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class BudgetsBudgetPlannedLimitOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): BudgetsBudgetPlannedLimit | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._amount !== undefined) {
      hasAnyValues = true;
      internalValueResult.amount = this._amount;
    }
    if (this._startTime !== undefined) {
      hasAnyValues = true;
      internalValueResult.startTime = this._startTime;
    }
    if (this._unit !== undefined) {
      hasAnyValues = true;
      internalValueResult.unit = this._unit;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: BudgetsBudgetPlannedLimit | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._amount = undefined;
      this._startTime = undefined;
      this._unit = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._amount = value.amount;
      this._startTime = value.startTime;
      this._unit = value.unit;
    }
  }

  // amount - computed: false, optional: false, required: true
  private _amount?: string; 
  public get amount() {
    return this.getStringAttribute('amount');
  }
  public set amount(value: string) {
    this._amount = value;
  }
  // Temporarily expose input value. Use with caution.
  public get amountInput() {
    return this._amount;
  }

  // start_time - computed: false, optional: false, required: true
  private _startTime?: string; 
  public get startTime() {
    return this.getStringAttribute('start_time');
  }
  public set startTime(value: string) {
    this._startTime = value;
  }
  // Temporarily expose input value. Use with caution.
  public get startTimeInput() {
    return this._startTime;
  }

  // unit - computed: false, optional: false, required: true
  private _unit?: string; 
  public get unit() {
    return this.getStringAttribute('unit');
  }
  public set unit(value: string) {
    this._unit = value;
  }
  // Temporarily expose input value. Use with caution.
  public get unitInput() {
    return this._unit;
  }
}

export class BudgetsBudgetPlannedLimitList extends cdktn.ComplexList {
  public internalValue? : BudgetsBudgetPlannedLimit[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): BudgetsBudgetPlannedLimitOutputReference {
    return new BudgetsBudgetPlannedLimitOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget aws_budgets_budget}
*/
export class BudgetsBudget extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "aws_budgets_budget";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the BudgetsBudget to import
  * @param importFromId The id of the existing BudgetsBudget that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the BudgetsBudget to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "aws_budgets_budget", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget aws_budgets_budget} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options BudgetsBudgetConfig
  */
  public constructor(scope: Construct, id: string, config: BudgetsBudgetConfig) {
    super(scope, id, {
      terraformResourceType: 'aws_budgets_budget',
      terraformGeneratorMetadata: {
        providerName: 'aws',
        providerVersion: '6.75.0',
        providerVersionConstraint: '~> 6.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._accountId = config.accountId;
    this._billingViewArn = config.billingViewArn;
    this._budgetType = config.budgetType;
    this._id = config.id;
    this._limitAmount = config.limitAmount;
    this._limitUnit = config.limitUnit;
    this._metrics = config.metrics;
    this._name = config.name;
    this._namePrefix = config.namePrefix;
    this._tags = config.tags;
    this._tagsAll = config.tagsAll;
    this._timePeriodEnd = config.timePeriodEnd;
    this._timePeriodStart = config.timePeriodStart;
    this._timeUnit = config.timeUnit;
    this._autoAdjustData.internalValue = config.autoAdjustData;
    this._costFilter.internalValue = config.costFilter;
    this._costTypes.internalValue = config.costTypes;
    this._filterExpression.internalValue = config.filterExpression;
    this._notification.internalValue = config.notification;
    this._plannedLimit.internalValue = config.plannedLimit;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // account_id - computed: true, optional: true, required: false
  private _accountId?: string; 
  public get accountId() {
    return this.getStringAttribute('account_id');
  }
  public set accountId(value: string) {
    this._accountId = value;
  }
  public resetAccountId() {
    this._accountId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountIdInput() {
    return this._accountId;
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // billing_view_arn - computed: false, optional: true, required: false
  private _billingViewArn?: string; 
  public get billingViewArn() {
    return this.getStringAttribute('billing_view_arn');
  }
  public set billingViewArn(value: string) {
    this._billingViewArn = value;
  }
  public resetBillingViewArn() {
    this._billingViewArn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get billingViewArnInput() {
    return this._billingViewArn;
  }

  // budget_type - computed: false, optional: false, required: true
  private _budgetType?: string; 
  public get budgetType() {
    return this.getStringAttribute('budget_type');
  }
  public set budgetType(value: string) {
    this._budgetType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get budgetTypeInput() {
    return this._budgetType;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // limit_amount - computed: true, optional: true, required: false
  private _limitAmount?: string; 
  public get limitAmount() {
    return this.getStringAttribute('limit_amount');
  }
  public set limitAmount(value: string) {
    this._limitAmount = value;
  }
  public resetLimitAmount() {
    this._limitAmount = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitAmountInput() {
    return this._limitAmount;
  }

  // limit_unit - computed: true, optional: true, required: false
  private _limitUnit?: string; 
  public get limitUnit() {
    return this.getStringAttribute('limit_unit');
  }
  public set limitUnit(value: string) {
    this._limitUnit = value;
  }
  public resetLimitUnit() {
    this._limitUnit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitUnitInput() {
    return this._limitUnit;
  }

  // metrics - computed: false, optional: true, required: false
  private _metrics?: string[]; 
  public get metrics() {
    return this.getListAttribute('metrics');
  }
  public set metrics(value: string[]) {
    this._metrics = value;
  }
  public resetMetrics() {
    this._metrics = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metricsInput() {
    return this._metrics;
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // name_prefix - computed: true, optional: true, required: false
  private _namePrefix?: string; 
  public get namePrefix() {
    return this.getStringAttribute('name_prefix');
  }
  public set namePrefix(value: string) {
    this._namePrefix = value;
  }
  public resetNamePrefix() {
    this._namePrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get namePrefixInput() {
    return this._namePrefix;
  }

  // tags - computed: false, optional: true, required: false
  private _tags?: { [key: string]: string }; 
  public get tags() {
    return this.getStringMapAttribute('tags');
  }
  public set tags(value: { [key: string]: string }) {
    this._tags = value;
  }
  public resetTags() {
    this._tags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags;
  }

  // tags_all - computed: true, optional: true, required: false
  private _tagsAll?: { [key: string]: string }; 
  public get tagsAll() {
    return this.getStringMapAttribute('tags_all');
  }
  public set tagsAll(value: { [key: string]: string }) {
    this._tagsAll = value;
  }
  public resetTagsAll() {
    this._tagsAll = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsAllInput() {
    return this._tagsAll;
  }

  // time_period_end - computed: false, optional: true, required: false
  private _timePeriodEnd?: string; 
  public get timePeriodEnd() {
    return this.getStringAttribute('time_period_end');
  }
  public set timePeriodEnd(value: string) {
    this._timePeriodEnd = value;
  }
  public resetTimePeriodEnd() {
    this._timePeriodEnd = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timePeriodEndInput() {
    return this._timePeriodEnd;
  }

  // time_period_start - computed: true, optional: true, required: false
  private _timePeriodStart?: string; 
  public get timePeriodStart() {
    return this.getStringAttribute('time_period_start');
  }
  public set timePeriodStart(value: string) {
    this._timePeriodStart = value;
  }
  public resetTimePeriodStart() {
    this._timePeriodStart = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timePeriodStartInput() {
    return this._timePeriodStart;
  }

  // time_unit - computed: false, optional: false, required: true
  private _timeUnit?: string; 
  public get timeUnit() {
    return this.getStringAttribute('time_unit');
  }
  public set timeUnit(value: string) {
    this._timeUnit = value;
  }
  // Temporarily expose input value. Use with caution.
  public get timeUnitInput() {
    return this._timeUnit;
  }

  // auto_adjust_data - computed: false, optional: true, required: false
  private _autoAdjustData = new BudgetsBudgetAutoAdjustDataOutputReference(this, "auto_adjust_data");
  public get autoAdjustData() {
    return this._autoAdjustData;
  }
  public putAutoAdjustData(value: BudgetsBudgetAutoAdjustData) {
    this._autoAdjustData.internalValue = value;
  }
  public resetAutoAdjustData() {
    this._autoAdjustData.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get autoAdjustDataInput() {
    return this._autoAdjustData.internalValue;
  }

  // cost_filter - computed: false, optional: true, required: false
  private _costFilter = new BudgetsBudgetCostFilterList(this, "cost_filter", true);
  public get costFilter() {
    return this._costFilter;
  }
  public putCostFilter(value: BudgetsBudgetCostFilter[] | cdktn.IResolvable) {
    this._costFilter.internalValue = value;
  }
  public resetCostFilter() {
    this._costFilter.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costFilterInput() {
    return this._costFilter.internalValue;
  }

  // cost_types - computed: false, optional: true, required: false
  private _costTypes = new BudgetsBudgetCostTypesOutputReference(this, "cost_types");
  public get costTypes() {
    return this._costTypes;
  }
  public putCostTypes(value: BudgetsBudgetCostTypes) {
    this._costTypes.internalValue = value;
  }
  public resetCostTypes() {
    this._costTypes.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get costTypesInput() {
    return this._costTypes.internalValue;
  }

  // filter_expression - computed: false, optional: true, required: false
  private _filterExpression = new BudgetsBudgetFilterExpressionOutputReference(this, "filter_expression");
  public get filterExpression() {
    return this._filterExpression;
  }
  public putFilterExpression(value: BudgetsBudgetFilterExpression) {
    this._filterExpression.internalValue = value;
  }
  public resetFilterExpression() {
    this._filterExpression.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterExpressionInput() {
    return this._filterExpression.internalValue;
  }

  // notification - computed: false, optional: true, required: false
  private _notification = new BudgetsBudgetNotificationList(this, "notification", true);
  public get notification() {
    return this._notification;
  }
  public putNotification(value: BudgetsBudgetNotification[] | cdktn.IResolvable) {
    this._notification.internalValue = value;
  }
  public resetNotification() {
    this._notification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notificationInput() {
    return this._notification.internalValue;
  }

  // planned_limit - computed: false, optional: true, required: false
  private _plannedLimit = new BudgetsBudgetPlannedLimitList(this, "planned_limit", true);
  public get plannedLimit() {
    return this._plannedLimit;
  }
  public putPlannedLimit(value: BudgetsBudgetPlannedLimit[] | cdktn.IResolvable) {
    this._plannedLimit.internalValue = value;
  }
  public resetPlannedLimit() {
    this._plannedLimit.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get plannedLimitInput() {
    return this._plannedLimit.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      account_id: cdktn.stringToTerraform(this._accountId),
      billing_view_arn: cdktn.stringToTerraform(this._billingViewArn),
      budget_type: cdktn.stringToTerraform(this._budgetType),
      id: cdktn.stringToTerraform(this._id),
      limit_amount: cdktn.stringToTerraform(this._limitAmount),
      limit_unit: cdktn.stringToTerraform(this._limitUnit),
      metrics: cdktn.listMapper(cdktn.stringToTerraform, false)(this._metrics),
      name: cdktn.stringToTerraform(this._name),
      name_prefix: cdktn.stringToTerraform(this._namePrefix),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      tags_all: cdktn.hashMapper(cdktn.stringToTerraform)(this._tagsAll),
      time_period_end: cdktn.stringToTerraform(this._timePeriodEnd),
      time_period_start: cdktn.stringToTerraform(this._timePeriodStart),
      time_unit: cdktn.stringToTerraform(this._timeUnit),
      auto_adjust_data: budgetsBudgetAutoAdjustDataToTerraform(this._autoAdjustData.internalValue),
      cost_filter: cdktn.listMapper(budgetsBudgetCostFilterToTerraform, true)(this._costFilter.internalValue),
      cost_types: budgetsBudgetCostTypesToTerraform(this._costTypes.internalValue),
      filter_expression: budgetsBudgetFilterExpressionToTerraform(this._filterExpression.internalValue),
      notification: cdktn.listMapper(budgetsBudgetNotificationToTerraform, true)(this._notification.internalValue),
      planned_limit: cdktn.listMapper(budgetsBudgetPlannedLimitToTerraform, true)(this._plannedLimit.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      account_id: {
        value: cdktn.stringToHclTerraform(this._accountId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      billing_view_arn: {
        value: cdktn.stringToHclTerraform(this._billingViewArn),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      budget_type: {
        value: cdktn.stringToHclTerraform(this._budgetType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      limit_amount: {
        value: cdktn.stringToHclTerraform(this._limitAmount),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      limit_unit: {
        value: cdktn.stringToHclTerraform(this._limitUnit),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      metrics: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._metrics),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name_prefix: {
        value: cdktn.stringToHclTerraform(this._namePrefix),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tags: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      tags_all: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tagsAll),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      time_period_end: {
        value: cdktn.stringToHclTerraform(this._timePeriodEnd),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      time_period_start: {
        value: cdktn.stringToHclTerraform(this._timePeriodStart),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      time_unit: {
        value: cdktn.stringToHclTerraform(this._timeUnit),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      auto_adjust_data: {
        value: budgetsBudgetAutoAdjustDataToHclTerraform(this._autoAdjustData.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BudgetsBudgetAutoAdjustDataList",
      },
      cost_filter: {
        value: cdktn.listMapperHcl(budgetsBudgetCostFilterToHclTerraform, true)(this._costFilter.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "BudgetsBudgetCostFilterList",
      },
      cost_types: {
        value: budgetsBudgetCostTypesToHclTerraform(this._costTypes.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BudgetsBudgetCostTypesList",
      },
      filter_expression: {
        value: budgetsBudgetFilterExpressionToHclTerraform(this._filterExpression.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "BudgetsBudgetFilterExpressionList",
      },
      notification: {
        value: cdktn.listMapperHcl(budgetsBudgetNotificationToHclTerraform, true)(this._notification.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "BudgetsBudgetNotificationList",
      },
      planned_limit: {
        value: cdktn.listMapperHcl(budgetsBudgetPlannedLimitToHclTerraform, true)(this._plannedLimit.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "BudgetsBudgetPlannedLimitList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
