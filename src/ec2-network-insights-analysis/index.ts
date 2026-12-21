/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface Ec2NetworkInsightsAnalysisConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#filter_in_arns Ec2NetworkInsightsAnalysis#filter_in_arns}
  */
  readonly filterInArns?: string[];
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#id Ec2NetworkInsightsAnalysis#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#network_insights_path_id Ec2NetworkInsightsAnalysis#network_insights_path_id}
  */
  readonly networkInsightsPathId: string;
  /**
  * Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#region Ec2NetworkInsightsAnalysis#region}
  */
  readonly region?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#tags Ec2NetworkInsightsAnalysis#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#tags_all Ec2NetworkInsightsAnalysis#tags_all}
  */
  readonly tagsAll?: { [key: string]: string };
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#wait_for_completion Ec2NetworkInsightsAnalysis#wait_for_completion}
  */
  readonly waitForCompletion?: boolean | cdktn.IResolvable;
}
export interface Ec2NetworkInsightsAnalysisAlternatePathHints {
}

export function ec2NetworkInsightsAnalysisAlternatePathHintsToTerraform(struct?: Ec2NetworkInsightsAnalysisAlternatePathHints): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisAlternatePathHintsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisAlternatePathHints): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisAlternatePathHintsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisAlternatePathHints | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisAlternatePathHints | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // component_arn - computed: true, optional: false, required: false
  public get componentArn() {
    return this.getStringAttribute('component_arn');
  }

  // component_id - computed: true, optional: false, required: false
  public get componentId() {
    return this.getStringAttribute('component_id');
  }
}

export class Ec2NetworkInsightsAnalysisAlternatePathHintsList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisAlternatePathHintsOutputReference {
    return new Ec2NetworkInsightsAnalysisAlternatePathHintsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsAcl {
}

export function ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAcl): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAcl): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsAclOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsAcl | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsAcl | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsAclList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsAclOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsAclOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsAclRulePortRange {
}

export function ec2NetworkInsightsAnalysisExplanationsAclRulePortRangeToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAclRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsAclRulePortRangeToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAclRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsAclRule {
}

export function ec2NetworkInsightsAnalysisExplanationsAclRuleToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAclRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsAclRuleToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAclRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsAclRuleOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsAclRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsAclRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cidr - computed: true, optional: false, required: false
  public get cidr() {
    return this.getStringAttribute('cidr');
  }

  // egress - computed: true, optional: false, required: false
  public get egress() {
    return this.getBooleanAttribute('egress');
  }

  // port_range - computed: true, optional: false, required: false
  private _portRange = new Ec2NetworkInsightsAnalysisExplanationsPortRangesList(this, "port_range", false);
  public get portRange() {
    return this._portRange;
  }

  // protocol - computed: true, optional: false, required: false
  public get protocol() {
    return this.getStringAttribute('protocol');
  }

  // rule_action - computed: true, optional: false, required: false
  public get ruleAction() {
    return this.getStringAttribute('rule_action');
  }

  // rule_number - computed: true, optional: false, required: false
  public get ruleNumber() {
    return this.getNumberAttribute('rule_number');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsAclRuleList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsAclRuleOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsAclRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsAttachedTo {
}

export function ec2NetworkInsightsAnalysisExplanationsAttachedToToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAttachedTo): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsAttachedToToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsAttachedTo): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener {
}

export function ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListener | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // instance_port - computed: true, optional: false, required: false
  public get instancePort() {
    return this.getNumberAttribute('instance_port');
  }

  // load_balancer_port - computed: true, optional: false, required: false
  public get loadBalancerPort() {
    return this.getNumberAttribute('load_balancer_port');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsComponent {
}

export function ec2NetworkInsightsAnalysisExplanationsComponentToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsComponentToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsCustomerGateway {
}

export function ec2NetworkInsightsAnalysisExplanationsCustomerGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsCustomerGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsCustomerGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsCustomerGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsDestination {
}

export function ec2NetworkInsightsAnalysisExplanationsDestinationToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsDestination): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsDestinationToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsDestination): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsDestinationVpc {
}

export function ec2NetworkInsightsAnalysisExplanationsDestinationVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsDestinationVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsDestinationVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsDestinationVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListener {
}

export function ec2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListenerToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListener): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListenerToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsElasticLoadBalancerListener): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsIngressRouteTable {
}

export function ec2NetworkInsightsAnalysisExplanationsIngressRouteTableToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsIngressRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsIngressRouteTableToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsIngressRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsInternetGateway {
}

export function ec2NetworkInsightsAnalysisExplanationsInternetGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsInternetGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsInternetGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsInternetGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroup {
}

export function ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroup): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroup): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroups {
}

export function ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupsToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroups): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroupsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsLoadBalancerTargetGroups): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsNatGateway {
}

export function ec2NetworkInsightsAnalysisExplanationsNatGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsNatGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsNatGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsNatGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsNetworkInterface {
}

export function ec2NetworkInsightsAnalysisExplanationsNetworkInterfaceToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsNetworkInterface): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsNetworkInterfaceToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsNetworkInterface): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsPortRanges {
}

export function ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsPortRanges): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsPortRanges): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsPortRangesOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsPortRanges | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsPortRanges | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // from - computed: true, optional: false, required: false
  public get from() {
    return this.getNumberAttribute('from');
  }

  // to - computed: true, optional: false, required: false
  public get to() {
    return this.getNumberAttribute('to');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsPortRangesList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsPortRangesOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsPortRangesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsPrefixListStruct {
}

export function ec2NetworkInsightsAnalysisExplanationsPrefixListStructToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsPrefixListStruct): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsPrefixListStructToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsPrefixListStruct): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsRouteTable {
}

export function ec2NetworkInsightsAnalysisExplanationsRouteTableToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsRouteTableToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsRouteTableRoute {
}

export function ec2NetworkInsightsAnalysisExplanationsRouteTableRouteToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsRouteTableRoute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsRouteTableRouteToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsRouteTableRoute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsRouteTableRouteOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsRouteTableRoute | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsRouteTableRoute | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // destination_cidr - computed: true, optional: false, required: false
  public get destinationCidr() {
    return this.getStringAttribute('destination_cidr');
  }

  // destination_prefix_list_id - computed: true, optional: false, required: false
  public get destinationPrefixListId() {
    return this.getStringAttribute('destination_prefix_list_id');
  }

  // egress_only_internet_gateway_id - computed: true, optional: false, required: false
  public get egressOnlyInternetGatewayId() {
    return this.getStringAttribute('egress_only_internet_gateway_id');
  }

  // gateway_id - computed: true, optional: false, required: false
  public get gatewayId() {
    return this.getStringAttribute('gateway_id');
  }

  // instance_id - computed: true, optional: false, required: false
  public get instanceId() {
    return this.getStringAttribute('instance_id');
  }

  // nat_gateway_id - computed: true, optional: false, required: false
  public get natGatewayId() {
    return this.getStringAttribute('nat_gateway_id');
  }

  // network_interface_id - computed: true, optional: false, required: false
  public get networkInterfaceId() {
    return this.getStringAttribute('network_interface_id');
  }

  // origin - computed: true, optional: false, required: false
  public get origin() {
    return this.getStringAttribute('origin');
  }

  // transit_gateway_id - computed: true, optional: false, required: false
  public get transitGatewayId() {
    return this.getStringAttribute('transit_gateway_id');
  }

  // vpc_peering_connection_id - computed: true, optional: false, required: false
  public get vpcPeeringConnectionId() {
    return this.getStringAttribute('vpc_peering_connection_id');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsRouteTableRouteList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsRouteTableRouteOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsRouteTableRouteOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsSecurityGroup {
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroup): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroup): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRange {
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRangeToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRangeToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRule {
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRule): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRule | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRule | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // cidr - computed: true, optional: false, required: false
  public get cidr() {
    return this.getStringAttribute('cidr');
  }

  // direction - computed: true, optional: false, required: false
  public get direction() {
    return this.getStringAttribute('direction');
  }

  // port_range - computed: true, optional: false, required: false
  private _portRange = new Ec2NetworkInsightsAnalysisExplanationsPortRangesList(this, "port_range", false);
  public get portRange() {
    return this._portRange;
  }

  // prefix_list_id - computed: true, optional: false, required: false
  public get prefixListId() {
    return this.getStringAttribute('prefix_list_id');
  }

  // protocol - computed: true, optional: false, required: false
  public get protocol() {
    return this.getStringAttribute('protocol');
  }

  // security_group_id - computed: true, optional: false, required: false
  public get securityGroupId() {
    return this.getStringAttribute('security_group_id');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsSecurityGroups {
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupsToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroups): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsSecurityGroupsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSecurityGroups): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsSourceVpc {
}

export function ec2NetworkInsightsAnalysisExplanationsSourceVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSourceVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsSourceVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSourceVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsSubnet {
}

export function ec2NetworkInsightsAnalysisExplanationsSubnetToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSubnet): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsSubnetToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSubnet): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsSubnetRouteTable {
}

export function ec2NetworkInsightsAnalysisExplanationsSubnetRouteTableToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSubnetRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsSubnetRouteTableToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsSubnetRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsTransitGateway {
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsTransitGatewayAttachment {
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayAttachmentToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayAttachment): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayAttachmentToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayAttachment): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTable {
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTable): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRoute {
}

export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRoute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRoute): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRoute | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRoute | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // attachment_id - computed: true, optional: false, required: false
  public get attachmentId() {
    return this.getStringAttribute('attachment_id');
  }

  // destination_cidr - computed: true, optional: false, required: false
  public get destinationCidr() {
    return this.getStringAttribute('destination_cidr');
  }

  // prefix_list_id - computed: true, optional: false, required: false
  public get prefixListId() {
    return this.getStringAttribute('prefix_list_id');
  }

  // resource_id - computed: true, optional: false, required: false
  public get resourceId() {
    return this.getStringAttribute('resource_id');
  }

  // resource_type - computed: true, optional: false, required: false
  public get resourceType() {
    return this.getStringAttribute('resource_type');
  }

  // route_origin - computed: true, optional: false, required: false
  public get routeOrigin() {
    return this.getStringAttribute('route_origin');
  }

  // state - computed: true, optional: false, required: false
  public get state() {
    return this.getStringAttribute('state');
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisExplanationsVpc {
}

export function ec2NetworkInsightsAnalysisExplanationsVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsVpcEndpoint {
}

export function ec2NetworkInsightsAnalysisExplanationsVpcEndpointToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpcEndpoint): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsVpcEndpointToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpcEndpoint): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsVpcPeeringConnection {
}

export function ec2NetworkInsightsAnalysisExplanationsVpcPeeringConnectionToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpcPeeringConnection): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsVpcPeeringConnectionToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpcPeeringConnection): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsVpnConnection {
}

export function ec2NetworkInsightsAnalysisExplanationsVpnConnectionToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpnConnection): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsVpnConnectionToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpnConnection): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanationsVpnGateway {
}

export function ec2NetworkInsightsAnalysisExplanationsVpnGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpnGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisExplanationsVpnGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanationsVpnGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisExplanations {
}

export function ec2NetworkInsightsAnalysisExplanationsToTerraform(struct?: Ec2NetworkInsightsAnalysisExplanations): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisExplanationsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisExplanations): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisExplanationsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisExplanations | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisExplanations | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // acl - computed: true, optional: false, required: false
  private _acl = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "acl", false);
  public get acl() {
    return this._acl;
  }

  // acl_rule - computed: true, optional: false, required: false
  private _aclRule = new Ec2NetworkInsightsAnalysisExplanationsAclRuleList(this, "acl_rule", false);
  public get aclRule() {
    return this._aclRule;
  }

  // address - computed: true, optional: false, required: false
  public get address() {
    return this.getStringAttribute('address');
  }

  // addresses - computed: true, optional: false, required: false
  public get addresses() {
    return this.getListAttribute('addresses');
  }

  // attached_to - computed: true, optional: false, required: false
  private _attachedTo = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "attached_to", false);
  public get attachedTo() {
    return this._attachedTo;
  }

  // availability_zones - computed: true, optional: false, required: false
  public get availabilityZones() {
    return this.getListAttribute('availability_zones');
  }

  // cidrs - computed: true, optional: false, required: false
  public get cidrs() {
    return this.getListAttribute('cidrs');
  }

  // classic_load_balancer_listener - computed: true, optional: false, required: false
  private _classicLoadBalancerListener = new Ec2NetworkInsightsAnalysisExplanationsClassicLoadBalancerListenerList(this, "classic_load_balancer_listener", false);
  public get classicLoadBalancerListener() {
    return this._classicLoadBalancerListener;
  }

  // component - computed: true, optional: false, required: false
  private _component = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "component", false);
  public get component() {
    return this._component;
  }

  // customer_gateway - computed: true, optional: false, required: false
  private _customerGateway = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "customer_gateway", false);
  public get customerGateway() {
    return this._customerGateway;
  }

  // destination - computed: true, optional: false, required: false
  private _destination = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "destination", false);
  public get destination() {
    return this._destination;
  }

  // destination_vpc - computed: true, optional: false, required: false
  private _destinationVpc = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "destination_vpc", false);
  public get destinationVpc() {
    return this._destinationVpc;
  }

  // direction - computed: true, optional: false, required: false
  public get direction() {
    return this.getStringAttribute('direction');
  }

  // elastic_load_balancer_listener - computed: true, optional: false, required: false
  private _elasticLoadBalancerListener = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "elastic_load_balancer_listener", false);
  public get elasticLoadBalancerListener() {
    return this._elasticLoadBalancerListener;
  }

  // explanation_code - computed: true, optional: false, required: false
  public get explanationCode() {
    return this.getStringAttribute('explanation_code');
  }

  // ingress_route_table - computed: true, optional: false, required: false
  private _ingressRouteTable = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "ingress_route_table", false);
  public get ingressRouteTable() {
    return this._ingressRouteTable;
  }

  // internet_gateway - computed: true, optional: false, required: false
  private _internetGateway = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "internet_gateway", false);
  public get internetGateway() {
    return this._internetGateway;
  }

  // load_balancer_arn - computed: true, optional: false, required: false
  public get loadBalancerArn() {
    return this.getStringAttribute('load_balancer_arn');
  }

  // load_balancer_listener_port - computed: true, optional: false, required: false
  public get loadBalancerListenerPort() {
    return this.getNumberAttribute('load_balancer_listener_port');
  }

  // load_balancer_target_group - computed: true, optional: false, required: false
  private _loadBalancerTargetGroup = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "load_balancer_target_group", false);
  public get loadBalancerTargetGroup() {
    return this._loadBalancerTargetGroup;
  }

  // load_balancer_target_groups - computed: true, optional: false, required: false
  private _loadBalancerTargetGroups = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "load_balancer_target_groups", false);
  public get loadBalancerTargetGroups() {
    return this._loadBalancerTargetGroups;
  }

  // load_balancer_target_port - computed: true, optional: false, required: false
  public get loadBalancerTargetPort() {
    return this.getNumberAttribute('load_balancer_target_port');
  }

  // missing_component - computed: true, optional: false, required: false
  public get missingComponent() {
    return this.getStringAttribute('missing_component');
  }

  // nat_gateway - computed: true, optional: false, required: false
  private _natGateway = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "nat_gateway", false);
  public get natGateway() {
    return this._natGateway;
  }

  // network_interface - computed: true, optional: false, required: false
  private _networkInterface = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "network_interface", false);
  public get networkInterface() {
    return this._networkInterface;
  }

  // packet_field - computed: true, optional: false, required: false
  public get packetField() {
    return this.getStringAttribute('packet_field');
  }

  // port - computed: true, optional: false, required: false
  public get port() {
    return this.getNumberAttribute('port');
  }

  // port_ranges - computed: true, optional: false, required: false
  private _portRanges = new Ec2NetworkInsightsAnalysisExplanationsPortRangesList(this, "port_ranges", false);
  public get portRanges() {
    return this._portRanges;
  }

  // prefix_list - computed: true, optional: false, required: false
  private _prefixList = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "prefix_list", false);
  public get prefixList() {
    return this._prefixList;
  }

  // protocols - computed: true, optional: false, required: false
  public get protocols() {
    return this.getListAttribute('protocols');
  }

  // route_table - computed: true, optional: false, required: false
  private _routeTable = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "route_table", false);
  public get routeTable() {
    return this._routeTable;
  }

  // route_table_route - computed: true, optional: false, required: false
  private _routeTableRoute = new Ec2NetworkInsightsAnalysisExplanationsRouteTableRouteList(this, "route_table_route", false);
  public get routeTableRoute() {
    return this._routeTableRoute;
  }

  // security_group - computed: true, optional: false, required: false
  private _securityGroup = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "security_group", false);
  public get securityGroup() {
    return this._securityGroup;
  }

  // security_group_rule - computed: true, optional: false, required: false
  private _securityGroupRule = new Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleList(this, "security_group_rule", false);
  public get securityGroupRule() {
    return this._securityGroupRule;
  }

  // security_groups - computed: true, optional: false, required: false
  private _securityGroups = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "security_groups", false);
  public get securityGroups() {
    return this._securityGroups;
  }

  // source_vpc - computed: true, optional: false, required: false
  private _sourceVpc = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "source_vpc", false);
  public get sourceVpc() {
    return this._sourceVpc;
  }

  // state - computed: true, optional: false, required: false
  public get state() {
    return this.getStringAttribute('state');
  }

  // subnet - computed: true, optional: false, required: false
  private _subnet = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "subnet", false);
  public get subnet() {
    return this._subnet;
  }

  // subnet_route_table - computed: true, optional: false, required: false
  private _subnetRouteTable = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "subnet_route_table", false);
  public get subnetRouteTable() {
    return this._subnetRouteTable;
  }

  // transit_gateway - computed: true, optional: false, required: false
  private _transitGateway = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "transit_gateway", false);
  public get transitGateway() {
    return this._transitGateway;
  }

  // transit_gateway_attachment - computed: true, optional: false, required: false
  private _transitGatewayAttachment = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "transit_gateway_attachment", false);
  public get transitGatewayAttachment() {
    return this._transitGatewayAttachment;
  }

  // transit_gateway_route_table - computed: true, optional: false, required: false
  private _transitGatewayRouteTable = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "transit_gateway_route_table", false);
  public get transitGatewayRouteTable() {
    return this._transitGatewayRouteTable;
  }

  // transit_gateway_route_table_route - computed: true, optional: false, required: false
  private _transitGatewayRouteTableRoute = new Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteList(this, "transit_gateway_route_table_route", false);
  public get transitGatewayRouteTableRoute() {
    return this._transitGatewayRouteTableRoute;
  }

  // vpc - computed: true, optional: false, required: false
  private _vpc = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "vpc", false);
  public get vpc() {
    return this._vpc;
  }

  // vpc_endpoint - computed: true, optional: false, required: false
  private _vpcEndpoint = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "vpc_endpoint", false);
  public get vpcEndpoint() {
    return this._vpcEndpoint;
  }

  // vpc_peering_connection - computed: true, optional: false, required: false
  private _vpcPeeringConnection = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "vpc_peering_connection", false);
  public get vpcPeeringConnection() {
    return this._vpcPeeringConnection;
  }

  // vpn_connection - computed: true, optional: false, required: false
  private _vpnConnection = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "vpn_connection", false);
  public get vpnConnection() {
    return this._vpnConnection;
  }

  // vpn_gateway - computed: true, optional: false, required: false
  private _vpnGateway = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "vpn_gateway", false);
  public get vpnGateway() {
    return this._vpnGateway;
  }
}

export class Ec2NetworkInsightsAnalysisExplanationsList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisExplanationsOutputReference {
    return new Ec2NetworkInsightsAnalysisExplanationsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRange {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRangeToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRangeToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAclRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsAclRule {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAclRuleToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAclRule): any {
  return ec2NetworkInsightsAnalysisExplanationsAclRuleToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAclRuleToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAclRule): any {
  return ec2NetworkInsightsAnalysisExplanationsAclRuleToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsComponent {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsComponentToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsComponentToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetails {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetails): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetailsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAdditionalDetails): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsAttachedTo {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAttachedToToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAttachedTo): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsAttachedToToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsAttachedTo): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsComponent {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsComponentToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsComponentToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsDestinationVpc {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsDestinationVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsDestinationVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsDestinationVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsDestinationVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRanges {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRanges {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeader {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeader): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeaderToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsInboundHeader): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRanges {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRanges {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeader {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeader): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeaderToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsOutboundHeader): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsRouteTableRoute {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsRouteTableRouteToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsRouteTableRouteToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsRouteTableRouteToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsRouteTableRouteToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRange {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRangeToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRangeToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRule {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRuleToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRule): any {
  return ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRuleToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSecurityGroupRule): any {
  return ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsSourceVpc {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSourceVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSourceVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSourceVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSourceVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsSubnet {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSubnetToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSubnet): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsSubnetToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsSubnet): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsTransitGateway {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsTransitGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsTransitGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayRouteTableRoute {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayRouteTableRouteToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayRouteTableRouteToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsTransitGatewayRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponentsVpc {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponentsVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisForwardPathComponents {
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsToTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponents): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisForwardPathComponentsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisForwardPathComponents): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRange {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRangeToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRangeToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAclRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsAclRule {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAclRuleToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAclRule): any {
  return ec2NetworkInsightsAnalysisExplanationsAclRuleToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAclRuleToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAclRule): any {
  return ec2NetworkInsightsAnalysisExplanationsAclRuleToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsComponent {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsComponentToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsComponentToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetails {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetails): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetails): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetails | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetails | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // additional_detail_type - computed: true, optional: false, required: false
  public get additionalDetailType() {
    return this.getStringAttribute('additional_detail_type');
  }

  // component - computed: true, optional: false, required: false
  private _component = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "component", false);
  public get component() {
    return this._component;
  }
}

export class Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsOutputReference {
    return new Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsAttachedTo {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAttachedToToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAttachedTo): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsAttachedToToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsAttachedTo): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsComponent {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsComponentToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsComponentToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsComponent): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsDestinationVpc {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsDestinationVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsDestinationVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsDestinationVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsDestinationVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRanges {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRanges {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeader {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeader): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeader): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeader | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeader | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // destination_addresses - computed: true, optional: false, required: false
  public get destinationAddresses() {
    return this.getListAttribute('destination_addresses');
  }

  // destination_port_ranges - computed: true, optional: false, required: false
  private _destinationPortRanges = new Ec2NetworkInsightsAnalysisExplanationsPortRangesList(this, "destination_port_ranges", false);
  public get destinationPortRanges() {
    return this._destinationPortRanges;
  }

  // protocol - computed: true, optional: false, required: false
  public get protocol() {
    return this.getStringAttribute('protocol');
  }

  // source_addresses - computed: true, optional: false, required: false
  public get sourceAddresses() {
    return this.getListAttribute('source_addresses');
  }

  // source_port_ranges - computed: true, optional: false, required: false
  private _sourcePortRanges = new Ec2NetworkInsightsAnalysisExplanationsPortRangesList(this, "source_port_ranges", false);
  public get sourcePortRanges() {
    return this._sourcePortRanges;
  }
}

export class Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderOutputReference {
    return new Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRanges {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderDestinationPortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRanges {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRangesToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRangesToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderSourcePortRanges): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeader {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeader): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeaderToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsOutboundHeader): any {
  return ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsRouteTableRoute {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsRouteTableRouteToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsRouteTableRouteToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsRouteTableRouteToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsRouteTableRouteToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRange {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRangeToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRangeToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRulePortRange): any {
  return ec2NetworkInsightsAnalysisExplanationsPortRangesToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRule {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRuleToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRule): any {
  return ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRuleToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSecurityGroupRule): any {
  return ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsSourceVpc {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSourceVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSourceVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSourceVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSourceVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsSubnet {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSubnetToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSubnet): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsSubnetToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsSubnet): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsTransitGateway {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsTransitGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsTransitGateway): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayRouteTableRoute {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayRouteTableRouteToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayRouteTableRouteToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsTransitGatewayRouteTableRoute): any {
  return ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponentsVpc {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsVpcToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToTerraform(struct);
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsVpcToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponentsVpc): any {
  return ec2NetworkInsightsAnalysisExplanationsAclToHclTerraform(struct);
}
export interface Ec2NetworkInsightsAnalysisReturnPathComponents {
}

export function ec2NetworkInsightsAnalysisReturnPathComponentsToTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponents): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function ec2NetworkInsightsAnalysisReturnPathComponentsToHclTerraform(struct?: Ec2NetworkInsightsAnalysisReturnPathComponents): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class Ec2NetworkInsightsAnalysisReturnPathComponentsOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): Ec2NetworkInsightsAnalysisReturnPathComponents | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: Ec2NetworkInsightsAnalysisReturnPathComponents | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // acl_rule - computed: true, optional: false, required: false
  private _aclRule = new Ec2NetworkInsightsAnalysisExplanationsAclRuleList(this, "acl_rule", false);
  public get aclRule() {
    return this._aclRule;
  }

  // additional_details - computed: true, optional: false, required: false
  private _additionalDetails = new Ec2NetworkInsightsAnalysisReturnPathComponentsAdditionalDetailsList(this, "additional_details", false);
  public get additionalDetails() {
    return this._additionalDetails;
  }

  // attached_to - computed: true, optional: false, required: false
  private _attachedTo = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "attached_to", false);
  public get attachedTo() {
    return this._attachedTo;
  }

  // component - computed: true, optional: false, required: false
  private _component = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "component", false);
  public get component() {
    return this._component;
  }

  // destination_vpc - computed: true, optional: false, required: false
  private _destinationVpc = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "destination_vpc", false);
  public get destinationVpc() {
    return this._destinationVpc;
  }

  // inbound_header - computed: true, optional: false, required: false
  private _inboundHeader = new Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderList(this, "inbound_header", false);
  public get inboundHeader() {
    return this._inboundHeader;
  }

  // outbound_header - computed: true, optional: false, required: false
  private _outboundHeader = new Ec2NetworkInsightsAnalysisReturnPathComponentsInboundHeaderList(this, "outbound_header", false);
  public get outboundHeader() {
    return this._outboundHeader;
  }

  // route_table_route - computed: true, optional: false, required: false
  private _routeTableRoute = new Ec2NetworkInsightsAnalysisExplanationsRouteTableRouteList(this, "route_table_route", false);
  public get routeTableRoute() {
    return this._routeTableRoute;
  }

  // security_group_rule - computed: true, optional: false, required: false
  private _securityGroupRule = new Ec2NetworkInsightsAnalysisExplanationsSecurityGroupRuleList(this, "security_group_rule", false);
  public get securityGroupRule() {
    return this._securityGroupRule;
  }

  // sequence_number - computed: true, optional: false, required: false
  public get sequenceNumber() {
    return this.getNumberAttribute('sequence_number');
  }

  // source_vpc - computed: true, optional: false, required: false
  private _sourceVpc = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "source_vpc", false);
  public get sourceVpc() {
    return this._sourceVpc;
  }

  // subnet - computed: true, optional: false, required: false
  private _subnet = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "subnet", false);
  public get subnet() {
    return this._subnet;
  }

  // transit_gateway - computed: true, optional: false, required: false
  private _transitGateway = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "transit_gateway", false);
  public get transitGateway() {
    return this._transitGateway;
  }

  // transit_gateway_route_table_route - computed: true, optional: false, required: false
  private _transitGatewayRouteTableRoute = new Ec2NetworkInsightsAnalysisExplanationsTransitGatewayRouteTableRouteList(this, "transit_gateway_route_table_route", false);
  public get transitGatewayRouteTableRoute() {
    return this._transitGatewayRouteTableRoute;
  }

  // vpc - computed: true, optional: false, required: false
  private _vpc = new Ec2NetworkInsightsAnalysisExplanationsAclList(this, "vpc", false);
  public get vpc() {
    return this._vpc;
  }
}

export class Ec2NetworkInsightsAnalysisReturnPathComponentsList extends cdktn.ComplexList {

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
  public get(index: number): Ec2NetworkInsightsAnalysisReturnPathComponentsOutputReference {
    return new Ec2NetworkInsightsAnalysisReturnPathComponentsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis aws_ec2_network_insights_analysis}
*/
export class Ec2NetworkInsightsAnalysis extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "aws_ec2_network_insights_analysis";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a Ec2NetworkInsightsAnalysis resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the Ec2NetworkInsightsAnalysis to import
  * @param importFromId The id of the existing Ec2NetworkInsightsAnalysis that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the Ec2NetworkInsightsAnalysis to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "aws_ec2_network_insights_analysis", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/ec2_network_insights_analysis aws_ec2_network_insights_analysis} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options Ec2NetworkInsightsAnalysisConfig
  */
  public constructor(scope: Construct, id: string, config: Ec2NetworkInsightsAnalysisConfig) {
    super(scope, id, {
      terraformResourceType: 'aws_ec2_network_insights_analysis',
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
    this._filterInArns = config.filterInArns;
    this._id = config.id;
    this._networkInsightsPathId = config.networkInsightsPathId;
    this._region = config.region;
    this._tags = config.tags;
    this._tagsAll = config.tagsAll;
    this._waitForCompletion = config.waitForCompletion;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // alternate_path_hints - computed: true, optional: false, required: false
  private _alternatePathHints = new Ec2NetworkInsightsAnalysisAlternatePathHintsList(this, "alternate_path_hints", false);
  public get alternatePathHints() {
    return this._alternatePathHints;
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // explanations - computed: true, optional: false, required: false
  private _explanations = new Ec2NetworkInsightsAnalysisExplanationsList(this, "explanations", false);
  public get explanations() {
    return this._explanations;
  }

  // filter_in_arns - computed: false, optional: true, required: false
  private _filterInArns?: string[]; 
  public get filterInArns() {
    return cdktn.Fn.tolist(this.getListAttribute('filter_in_arns'));
  }
  public set filterInArns(value: string[]) {
    this._filterInArns = value;
  }
  public resetFilterInArns() {
    this._filterInArns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filterInArnsInput() {
    return this._filterInArns;
  }

  // forward_path_components - computed: true, optional: false, required: false
  private _forwardPathComponents = new Ec2NetworkInsightsAnalysisReturnPathComponentsList(this, "forward_path_components", false);
  public get forwardPathComponents() {
    return this._forwardPathComponents;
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

  // network_insights_path_id - computed: false, optional: false, required: true
  private _networkInsightsPathId?: string; 
  public get networkInsightsPathId() {
    return this.getStringAttribute('network_insights_path_id');
  }
  public set networkInsightsPathId(value: string) {
    this._networkInsightsPathId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get networkInsightsPathIdInput() {
    return this._networkInsightsPathId;
  }

  // path_found - computed: true, optional: false, required: false
  public get pathFound() {
    return this.getBooleanAttribute('path_found');
  }

  // region - computed: true, optional: true, required: false
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  public resetRegion() {
    this._region = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // return_path_components - computed: true, optional: false, required: false
  private _returnPathComponents = new Ec2NetworkInsightsAnalysisReturnPathComponentsList(this, "return_path_components", false);
  public get returnPathComponents() {
    return this._returnPathComponents;
  }

  // start_date - computed: true, optional: false, required: false
  public get startDate() {
    return this.getStringAttribute('start_date');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // status_message - computed: true, optional: false, required: false
  public get statusMessage() {
    return this.getStringAttribute('status_message');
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

  // wait_for_completion - computed: false, optional: true, required: false
  private _waitForCompletion?: boolean | cdktn.IResolvable; 
  public get waitForCompletion() {
    return this.getBooleanAttribute('wait_for_completion');
  }
  public set waitForCompletion(value: boolean | cdktn.IResolvable) {
    this._waitForCompletion = value;
  }
  public resetWaitForCompletion() {
    this._waitForCompletion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get waitForCompletionInput() {
    return this._waitForCompletion;
  }

  // warning_message - computed: true, optional: false, required: false
  public get warningMessage() {
    return this.getStringAttribute('warning_message');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      filter_in_arns: cdktn.listMapper(cdktn.stringToTerraform, false)(this._filterInArns),
      id: cdktn.stringToTerraform(this._id),
      network_insights_path_id: cdktn.stringToTerraform(this._networkInsightsPathId),
      region: cdktn.stringToTerraform(this._region),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      tags_all: cdktn.hashMapper(cdktn.stringToTerraform)(this._tagsAll),
      wait_for_completion: cdktn.booleanToTerraform(this._waitForCompletion),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      filter_in_arns: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._filterInArns),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      network_insights_path_id: {
        value: cdktn.stringToHclTerraform(this._networkInsightsPathId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      region: {
        value: cdktn.stringToHclTerraform(this._region),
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
      wait_for_completion: {
        value: cdktn.booleanToHclTerraform(this._waitForCompletion),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
