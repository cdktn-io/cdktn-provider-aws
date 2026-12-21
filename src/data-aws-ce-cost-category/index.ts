/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsCeCostCategoryConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category#cost_category_arn DataAwsCeCostCategory#cost_category_arn}
  */
  readonly costCategoryArn: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category#id DataAwsCeCostCategory#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category#tags DataAwsCeCostCategory#tags}
  */
  readonly tags?: { [key: string]: string };
}
export interface DataAwsCeCostCategoryRuleInheritedValue {
}

export function dataAwsCeCostCategoryRuleInheritedValueToTerraform(struct?: DataAwsCeCostCategoryRuleInheritedValue): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleInheritedValueToHclTerraform(struct?: DataAwsCeCostCategoryRuleInheritedValue): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleInheritedValueOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleInheritedValue | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleInheritedValue | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // dimension_key - computed: true, optional: false, required: false
  public get dimensionKey() {
    return this.getStringAttribute('dimension_key');
  }

  // dimension_name - computed: true, optional: false, required: false
  public get dimensionName() {
    return this.getStringAttribute('dimension_name');
  }
}

export class DataAwsCeCostCategoryRuleInheritedValueList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleInheritedValueOutputReference {
    return new DataAwsCeCostCategoryRuleInheritedValueOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRuleRuleAndAndCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleAndAndCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndAndCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndAndDimension {
}

export function dataAwsCeCostCategoryRuleRuleAndAndDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndAndDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndAndTags {
}

export function dataAwsCeCostCategoryRuleRuleAndAndTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndAndTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndAnd {
}

export function dataAwsCeCostCategoryRuleRuleAndAndToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndAndToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleAndCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndDimension {
}

export function dataAwsCeCostCategoryRuleRuleAndDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndNotCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleAndNotCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndNotCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndNotDimension {
}

export function dataAwsCeCostCategoryRuleRuleAndNotDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndNotDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndNotTags {
}

export function dataAwsCeCostCategoryRuleRuleAndNotTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndNotTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndNot {
}

export function dataAwsCeCostCategoryRuleRuleAndNotToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNot): any {
  return dataAwsCeCostCategoryRuleRuleOrNotToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndNotToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndNot): any {
  return dataAwsCeCostCategoryRuleRuleOrNotToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndOrCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleAndOrCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndOrCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndOrDimension {
}

export function dataAwsCeCostCategoryRuleRuleAndOrDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndOrDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndOrTags {
}

export function dataAwsCeCostCategoryRuleRuleAndOrTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndOrTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndOr {
}

export function dataAwsCeCostCategoryRuleRuleAndOrToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOr): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndOrToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndOr): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAndTags {
}

export function dataAwsCeCostCategoryRuleRuleAndTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleAnd {
}

export function dataAwsCeCostCategoryRuleRuleAndToTerraform(struct?: DataAwsCeCostCategoryRuleRuleAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleAndToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleDimension {
}

export function dataAwsCeCostCategoryRuleRuleDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotAndCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleNotAndCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotAndCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotAndDimension {
}

export function dataAwsCeCostCategoryRuleRuleNotAndDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotAndDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotAndTags {
}

export function dataAwsCeCostCategoryRuleRuleNotAndTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotAndTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotAnd {
}

export function dataAwsCeCostCategoryRuleRuleNotAndToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotAndToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleNotCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotDimension {
}

export function dataAwsCeCostCategoryRuleRuleNotDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotNotCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleNotNotCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotNotCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotNotDimension {
}

export function dataAwsCeCostCategoryRuleRuleNotNotDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotNotDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotNotTags {
}

export function dataAwsCeCostCategoryRuleRuleNotNotTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotNotTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotNot {
}

export function dataAwsCeCostCategoryRuleRuleNotNotToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNot): any {
  return dataAwsCeCostCategoryRuleRuleOrNotToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotNotToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotNot): any {
  return dataAwsCeCostCategoryRuleRuleOrNotToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotOrCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleNotOrCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotOrCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotOrDimension {
}

export function dataAwsCeCostCategoryRuleRuleNotOrDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotOrDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotOrTags {
}

export function dataAwsCeCostCategoryRuleRuleNotOrTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotOrTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotOr {
}

export function dataAwsCeCostCategoryRuleRuleNotOrToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOr): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotOrToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotOr): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNotTags {
}

export function dataAwsCeCostCategoryRuleRuleNotTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleNotTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleNot {
}

export function dataAwsCeCostCategoryRuleRuleNotToTerraform(struct?: DataAwsCeCostCategoryRuleRuleNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleRuleNotToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleRuleNotOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleRuleNot | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleRuleNot | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // and - computed: true, optional: false, required: false
  private _and = new DataAwsCeCostCategoryRuleRuleOrOrList(this, "and", true);
  public get and() {
    return this._and;
  }

  // cost_category - computed: true, optional: false, required: false
  private _costCategory = new DataAwsCeCostCategoryRuleRuleTagsList(this, "cost_category", false);
  public get costCategory() {
    return this._costCategory;
  }

  // dimension - computed: true, optional: false, required: false
  private _dimension = new DataAwsCeCostCategoryRuleRuleTagsList(this, "dimension", false);
  public get dimension() {
    return this._dimension;
  }

  // not - computed: true, optional: false, required: false
  private _not = new DataAwsCeCostCategoryRuleRuleOrNotList(this, "not", false);
  public get not() {
    return this._not;
  }

  // or - computed: true, optional: false, required: false
  private _or = new DataAwsCeCostCategoryRuleRuleOrOrList(this, "or", true);
  public get or() {
    return this._or;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsCeCostCategoryRuleRuleTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }
}

export class DataAwsCeCostCategoryRuleRuleNotList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleRuleNotOutputReference {
    return new DataAwsCeCostCategoryRuleRuleNotOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRuleRuleOrAndCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleOrAndCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrAndCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAndCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrAndDimension {
}

export function dataAwsCeCostCategoryRuleRuleOrAndDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrAndDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAndDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrAndTags {
}

export function dataAwsCeCostCategoryRuleRuleOrAndTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrAndTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAndTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrAnd {
}

export function dataAwsCeCostCategoryRuleRuleOrAndToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrAndToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrAnd): any {
  return dataAwsCeCostCategoryRuleRuleOrOrToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleOrCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrDimension {
}

export function dataAwsCeCostCategoryRuleRuleOrDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrNotCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleOrNotCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrNotCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNotCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrNotDimension {
}

export function dataAwsCeCostCategoryRuleRuleOrNotDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrNotDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNotDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrNotTags {
}

export function dataAwsCeCostCategoryRuleRuleOrNotTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrNotTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNotTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrNot {
}

export function dataAwsCeCostCategoryRuleRuleOrNotToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleRuleOrNotToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrNot): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleRuleOrNotOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleRuleOrNot | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleRuleOrNot | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cost_category - computed: true, optional: false, required: false
  private _costCategory = new DataAwsCeCostCategoryRuleRuleTagsList(this, "cost_category", false);
  public get costCategory() {
    return this._costCategory;
  }

  // dimension - computed: true, optional: false, required: false
  private _dimension = new DataAwsCeCostCategoryRuleRuleTagsList(this, "dimension", false);
  public get dimension() {
    return this._dimension;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsCeCostCategoryRuleRuleTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }
}

export class DataAwsCeCostCategoryRuleRuleOrNotList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleRuleOrNotOutputReference {
    return new DataAwsCeCostCategoryRuleRuleOrNotOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRuleRuleOrOrCostCategory {
}

export function dataAwsCeCostCategoryRuleRuleOrOrCostCategoryToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrOrCostCategoryToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOrCostCategory): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrOrDimension {
}

export function dataAwsCeCostCategoryRuleRuleOrOrDimensionToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrOrDimensionToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOrDimension): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrOrTags {
}

export function dataAwsCeCostCategoryRuleRuleOrOrTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrOrTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOrOr {
}

export function dataAwsCeCostCategoryRuleRuleOrOrToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOr): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleRuleOrOrToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrOr): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleRuleOrOrOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleRuleOrOr | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleRuleOrOr | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cost_category - computed: true, optional: false, required: false
  private _costCategory = new DataAwsCeCostCategoryRuleRuleTagsList(this, "cost_category", false);
  public get costCategory() {
    return this._costCategory;
  }

  // dimension - computed: true, optional: false, required: false
  private _dimension = new DataAwsCeCostCategoryRuleRuleTagsList(this, "dimension", false);
  public get dimension() {
    return this._dimension;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsCeCostCategoryRuleRuleTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }
}

export class DataAwsCeCostCategoryRuleRuleOrOrList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleRuleOrOrOutputReference {
    return new DataAwsCeCostCategoryRuleRuleOrOrOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRuleRuleOrTags {
}

export function dataAwsCeCostCategoryRuleRuleOrTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct);
}

export function dataAwsCeCostCategoryRuleRuleOrTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOrTags): any {
  return dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct);
}
export interface DataAwsCeCostCategoryRuleRuleOr {
}

export function dataAwsCeCostCategoryRuleRuleOrToTerraform(struct?: DataAwsCeCostCategoryRuleRuleOr): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleRuleOrToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleOr): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleRuleOrOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleRuleOr | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleRuleOr | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // and - computed: true, optional: false, required: false
  private _and = new DataAwsCeCostCategoryRuleRuleOrOrList(this, "and", true);
  public get and() {
    return this._and;
  }

  // cost_category - computed: true, optional: false, required: false
  private _costCategory = new DataAwsCeCostCategoryRuleRuleTagsList(this, "cost_category", false);
  public get costCategory() {
    return this._costCategory;
  }

  // dimension - computed: true, optional: false, required: false
  private _dimension = new DataAwsCeCostCategoryRuleRuleTagsList(this, "dimension", false);
  public get dimension() {
    return this._dimension;
  }

  // not - computed: true, optional: false, required: false
  private _not = new DataAwsCeCostCategoryRuleRuleOrNotList(this, "not", false);
  public get not() {
    return this._not;
  }

  // or - computed: true, optional: false, required: false
  private _or = new DataAwsCeCostCategoryRuleRuleOrOrList(this, "or", true);
  public get or() {
    return this._or;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsCeCostCategoryRuleRuleTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }
}

export class DataAwsCeCostCategoryRuleRuleOrList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleRuleOrOutputReference {
    return new DataAwsCeCostCategoryRuleRuleOrOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRuleRuleTags {
}

export function dataAwsCeCostCategoryRuleRuleTagsToTerraform(struct?: DataAwsCeCostCategoryRuleRuleTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleRuleTagsToHclTerraform(struct?: DataAwsCeCostCategoryRuleRuleTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleRuleTagsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleRuleTags | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleRuleTags | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // match_options - computed: true, optional: false, required: false
  public get matchOptions() {
    return cdktn.Fn.tolist(this.getListAttribute('match_options'));
  }

  // values - computed: true, optional: false, required: false
  public get values() {
    return cdktn.Fn.tolist(this.getListAttribute('values'));
  }
}

export class DataAwsCeCostCategoryRuleRuleTagsList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleRuleTagsOutputReference {
    return new DataAwsCeCostCategoryRuleRuleTagsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRuleRule {
}

export function dataAwsCeCostCategoryRuleRuleToTerraform(struct?: DataAwsCeCostCategoryRuleRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleRuleToHclTerraform(struct?: DataAwsCeCostCategoryRuleRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRuleRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRuleRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // and - computed: true, optional: false, required: false
  private _and = new DataAwsCeCostCategoryRuleRuleOrList(this, "and", true);
  public get and() {
    return this._and;
  }

  // cost_category - computed: true, optional: false, required: false
  private _costCategory = new DataAwsCeCostCategoryRuleRuleTagsList(this, "cost_category", false);
  public get costCategory() {
    return this._costCategory;
  }

  // dimension - computed: true, optional: false, required: false
  private _dimension = new DataAwsCeCostCategoryRuleRuleTagsList(this, "dimension", false);
  public get dimension() {
    return this._dimension;
  }

  // not - computed: true, optional: false, required: false
  private _not = new DataAwsCeCostCategoryRuleRuleNotList(this, "not", false);
  public get not() {
    return this._not;
  }

  // or - computed: true, optional: false, required: false
  private _or = new DataAwsCeCostCategoryRuleRuleOrList(this, "or", true);
  public get or() {
    return this._or;
  }

  // tags - computed: true, optional: false, required: false
  private _tags = new DataAwsCeCostCategoryRuleRuleTagsList(this, "tags", false);
  public get tags() {
    return this._tags;
  }
}

export class DataAwsCeCostCategoryRuleRuleList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleRuleOutputReference {
    return new DataAwsCeCostCategoryRuleRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategoryRule {
}

export function dataAwsCeCostCategoryRuleToTerraform(struct?: DataAwsCeCostCategoryRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategoryRuleToHclTerraform(struct?: DataAwsCeCostCategoryRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategoryRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategoryRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategoryRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // inherited_value - computed: true, optional: false, required: false
  private _inheritedValue = new DataAwsCeCostCategoryRuleInheritedValueList(this, "inherited_value", false);
  public get inheritedValue() {
    return this._inheritedValue;
  }

  // rule - computed: true, optional: false, required: false
  private _rule = new DataAwsCeCostCategoryRuleRuleList(this, "rule", false);
  public get rule() {
    return this._rule;
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }

  // value - computed: true, optional: false, required: false
  public get value() {
    return this.getStringAttribute('value');
  }
}

export class DataAwsCeCostCategoryRuleList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategoryRuleOutputReference {
    return new DataAwsCeCostCategoryRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategorySplitChargeRuleParameter {
}

export function dataAwsCeCostCategorySplitChargeRuleParameterToTerraform(struct?: DataAwsCeCostCategorySplitChargeRuleParameter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategorySplitChargeRuleParameterToHclTerraform(struct?: DataAwsCeCostCategorySplitChargeRuleParameter): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategorySplitChargeRuleParameterOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategorySplitChargeRuleParameter | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategorySplitChargeRuleParameter | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }

  // values - computed: true, optional: false, required: false
  public get values() {
    return cdktn.Fn.tolist(this.getListAttribute('values'));
  }
}

export class DataAwsCeCostCategorySplitChargeRuleParameterList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategorySplitChargeRuleParameterOutputReference {
    return new DataAwsCeCostCategorySplitChargeRuleParameterOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface DataAwsCeCostCategorySplitChargeRule {
}

export function dataAwsCeCostCategorySplitChargeRuleToTerraform(struct?: DataAwsCeCostCategorySplitChargeRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsCeCostCategorySplitChargeRuleToHclTerraform(struct?: DataAwsCeCostCategorySplitChargeRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsCeCostCategorySplitChargeRuleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsCeCostCategorySplitChargeRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsCeCostCategorySplitChargeRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // method - computed: true, optional: false, required: false
  public get method() {
    return this.getStringAttribute('method');
  }

  // parameter - computed: true, optional: false, required: false
  private _parameter = new DataAwsCeCostCategorySplitChargeRuleParameterList(this, "parameter", true);
  public get parameter() {
    return this._parameter;
  }

  // source - computed: true, optional: false, required: false
  public get source() {
    return this.getStringAttribute('source');
  }

  // targets - computed: true, optional: false, required: false
  public get targets() {
    return cdktn.Fn.tolist(this.getListAttribute('targets'));
  }
}

export class DataAwsCeCostCategorySplitChargeRuleList extends cdktn.ComplexList {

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
  public get(index: number): DataAwsCeCostCategorySplitChargeRuleOutputReference {
    return new DataAwsCeCostCategorySplitChargeRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category aws_ce_cost_category}
*/
export class DataAwsCeCostCategory extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "aws_ce_cost_category";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsCeCostCategory resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsCeCostCategory to import
  * @param importFromId The id of the existing DataAwsCeCostCategory that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsCeCostCategory to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "aws_ce_cost_category", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/ce_cost_category aws_ce_cost_category} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsCeCostCategoryConfig
  */
  public constructor(scope: Construct, id: string, config: DataAwsCeCostCategoryConfig) {
    super(scope, id, {
      terraformResourceType: 'aws_ce_cost_category',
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
    this._costCategoryArn = config.costCategoryArn;
    this._id = config.id;
    this._tags = config.tags;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // cost_category_arn - computed: false, optional: false, required: true
  private _costCategoryArn?: string; 
  public get costCategoryArn() {
    return this.getStringAttribute('cost_category_arn');
  }
  public set costCategoryArn(value: string) {
    this._costCategoryArn = value;
  }
  // Temporarily expose input value. Use with caution.
  public get costCategoryArnInput() {
    return this._costCategoryArn;
  }

  // default_value - computed: true, optional: false, required: false
  public get defaultValue() {
    return this.getStringAttribute('default_value');
  }

  // effective_end - computed: true, optional: false, required: false
  public get effectiveEnd() {
    return this.getStringAttribute('effective_end');
  }

  // effective_start - computed: true, optional: false, required: false
  public get effectiveStart() {
    return this.getStringAttribute('effective_start');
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

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // rule - computed: true, optional: false, required: false
  private _rule = new DataAwsCeCostCategoryRuleList(this, "rule", true);
  public get rule() {
    return this._rule;
  }

  // rule_version - computed: true, optional: false, required: false
  public get ruleVersion() {
    return this.getStringAttribute('rule_version');
  }

  // split_charge_rule - computed: true, optional: false, required: false
  private _splitChargeRule = new DataAwsCeCostCategorySplitChargeRuleList(this, "split_charge_rule", true);
  public get splitChargeRule() {
    return this._splitChargeRule;
  }

  // tags - computed: true, optional: true, required: false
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      cost_category_arn: cdktn.stringToTerraform(this._costCategoryArn),
      id: cdktn.stringToTerraform(this._id),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      cost_category_arn: {
        value: cdktn.stringToHclTerraform(this._costCategoryArn),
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
      tags: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
