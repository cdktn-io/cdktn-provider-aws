# `budgetsBudget` Submodule <a name="`budgetsBudget` Submodule" id="@cdktn/provider-aws.budgetsBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### BudgetsBudget <a name="BudgetsBudget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget | aws_budgets_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudget(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  budget_type: str,
  time_unit: str,
  account_id: str = None,
  auto_adjust_data: BudgetsBudgetAutoAdjustData = None,
  billing_view_arn: str = None,
  cost_filter: IResolvable | typing.List[BudgetsBudgetCostFilter] = None,
  cost_types: BudgetsBudgetCostTypes = None,
  filter_expression: BudgetsBudgetFilterExpression = None,
  id: str = None,
  limit_amount: str = None,
  limit_unit: str = None,
  metrics: typing.List[str] = None,
  name: str = None,
  name_prefix: str = None,
  notification: IResolvable | typing.List[BudgetsBudgetNotification] = None,
  planned_limit: IResolvable | typing.List[BudgetsBudgetPlannedLimit] = None,
  tags: typing.Mapping[str] = None,
  tags_all: typing.Mapping[str] = None,
  time_period_end: str = None,
  time_period_start: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.budgetType">budget_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type \| BudgetsBudget#budget_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timeUnit">time_unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit \| BudgetsBudget#time_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.accountId">account_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id \| BudgetsBudget#account_id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.autoAdjustData">auto_adjust_data</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | auto_adjust_data block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.billingViewArn">billing_view_arn</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn \| BudgetsBudget#billing_view_arn}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costFilter">cost_filter</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]</code> | cost_filter block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costTypes">cost_types</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | cost_types block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.filterExpression">filter_expression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | filter_expression block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id \| BudgetsBudget#id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitAmount">limit_amount</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount \| BudgetsBudget#limit_amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitUnit">limit_unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit \| BudgetsBudget#limit_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.metrics">metrics</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics \| BudgetsBudget#metrics}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.namePrefix">name_prefix</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix \| BudgetsBudget#name_prefix}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.notification">notification</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]</code> | notification block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.plannedLimit">planned_limit</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]</code> | planned_limit block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags \| BudgetsBudget#tags}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tagsAll">tags_all</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all \| BudgetsBudget#tags_all}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodEnd">time_period_end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end \| BudgetsBudget#time_period_end}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodStart">time_period_start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start \| BudgetsBudget#time_period_start}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `budget_type`<sup>Required</sup> <a name="budget_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.budgetType"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type | BudgetsBudget#budget_type}.

---

##### `time_unit`<sup>Required</sup> <a name="time_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timeUnit"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit | BudgetsBudget#time_unit}.

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.accountId"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id | BudgetsBudget#account_id}.

---

##### `auto_adjust_data`<sup>Optional</sup> <a name="auto_adjust_data" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.autoAdjustData"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

auto_adjust_data block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_data | BudgetsBudget#auto_adjust_data}

---

##### `billing_view_arn`<sup>Optional</sup> <a name="billing_view_arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.billingViewArn"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn | BudgetsBudget#billing_view_arn}.

---

##### `cost_filter`<sup>Optional</sup> <a name="cost_filter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costFilter"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]

cost_filter block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_filter | BudgetsBudget#cost_filter}

---

##### `cost_types`<sup>Optional</sup> <a name="cost_types" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costTypes"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

cost_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_types | BudgetsBudget#cost_types}

---

##### `filter_expression`<sup>Optional</sup> <a name="filter_expression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.filterExpression"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

filter_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#filter_expression | BudgetsBudget#filter_expression}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id | BudgetsBudget#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `limit_amount`<sup>Optional</sup> <a name="limit_amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitAmount"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount | BudgetsBudget#limit_amount}.

---

##### `limit_unit`<sup>Optional</sup> <a name="limit_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitUnit"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit | BudgetsBudget#limit_unit}.

---

##### `metrics`<sup>Optional</sup> <a name="metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.metrics"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics | BudgetsBudget#metrics}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.name"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `name_prefix`<sup>Optional</sup> <a name="name_prefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.namePrefix"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix | BudgetsBudget#name_prefix}.

---

##### `notification`<sup>Optional</sup> <a name="notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.notification"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]

notification block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification | BudgetsBudget#notification}

---

##### `planned_limit`<sup>Optional</sup> <a name="planned_limit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.plannedLimit"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]

planned_limit block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#planned_limit | BudgetsBudget#planned_limit}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tags"></a>

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}.

---

##### `tags_all`<sup>Optional</sup> <a name="tags_all" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tagsAll"></a>

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all | BudgetsBudget#tags_all}.

---

##### `time_period_end`<sup>Optional</sup> <a name="time_period_end" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodEnd"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end | BudgetsBudget#time_period_end}.

---

##### `time_period_start`<sup>Optional</sup> <a name="time_period_start" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodStart"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start | BudgetsBudget#time_period_start}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData">put_auto_adjust_data</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter">put_cost_filter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes">put_cost_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression">put_filter_expression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification">put_notification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit">put_planned_limit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAccountId">reset_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAutoAdjustData">reset_auto_adjust_data</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetBillingViewArn">reset_billing_view_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostFilter">reset_cost_filter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostTypes">reset_cost_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetFilterExpression">reset_filter_expression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitAmount">reset_limit_amount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitUnit">reset_limit_unit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetMetrics">reset_metrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetName">reset_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNamePrefix">reset_name_prefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNotification">reset_notification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetPlannedLimit">reset_planned_limit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTagsAll">reset_tags_all</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodEnd">reset_time_period_end</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodStart">reset_time_period_start</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_auto_adjust_data` <a name="put_auto_adjust_data" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData"></a>

```python
def put_auto_adjust_data(
  auto_adjust_type: str,
  historical_options: BudgetsBudgetAutoAdjustDataHistoricalOptions = None
) -> None
```

###### `auto_adjust_type`<sup>Required</sup> <a name="auto_adjust_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData.parameter.autoAdjustType"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type | BudgetsBudget#auto_adjust_type}.

---

###### `historical_options`<sup>Optional</sup> <a name="historical_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData.parameter.historicalOptions"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

historical_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#historical_options | BudgetsBudget#historical_options}

---

##### `put_cost_filter` <a name="put_cost_filter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter"></a>

```python
def put_cost_filter(
  value: IResolvable | typing.List[BudgetsBudgetCostFilter]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]

---

##### `put_cost_types` <a name="put_cost_types" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes"></a>

```python
def put_cost_types(
  include_credit: bool | IResolvable = None,
  include_discount: bool | IResolvable = None,
  include_other_subscription: bool | IResolvable = None,
  include_recurring: bool | IResolvable = None,
  include_refund: bool | IResolvable = None,
  include_subscription: bool | IResolvable = None,
  include_support: bool | IResolvable = None,
  include_tax: bool | IResolvable = None,
  include_upfront: bool | IResolvable = None,
  use_amortized: bool | IResolvable = None,
  use_blended: bool | IResolvable = None
) -> None
```

###### `include_credit`<sup>Optional</sup> <a name="include_credit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeCredit"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit | BudgetsBudget#include_credit}.

---

###### `include_discount`<sup>Optional</sup> <a name="include_discount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeDiscount"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount | BudgetsBudget#include_discount}.

---

###### `include_other_subscription`<sup>Optional</sup> <a name="include_other_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeOtherSubscription"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription | BudgetsBudget#include_other_subscription}.

---

###### `include_recurring`<sup>Optional</sup> <a name="include_recurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeRecurring"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring | BudgetsBudget#include_recurring}.

---

###### `include_refund`<sup>Optional</sup> <a name="include_refund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeRefund"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund | BudgetsBudget#include_refund}.

---

###### `include_subscription`<sup>Optional</sup> <a name="include_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeSubscription"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription | BudgetsBudget#include_subscription}.

---

###### `include_support`<sup>Optional</sup> <a name="include_support" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeSupport"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support | BudgetsBudget#include_support}.

---

###### `include_tax`<sup>Optional</sup> <a name="include_tax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeTax"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax | BudgetsBudget#include_tax}.

---

###### `include_upfront`<sup>Optional</sup> <a name="include_upfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.includeUpfront"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront | BudgetsBudget#include_upfront}.

---

###### `use_amortized`<sup>Optional</sup> <a name="use_amortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.useAmortized"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized | BudgetsBudget#use_amortized}.

---

###### `use_blended`<sup>Optional</sup> <a name="use_blended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.useBlended"></a>

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended | BudgetsBudget#use_blended}.

---

##### `put_filter_expression` <a name="put_filter_expression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression"></a>

```python
def put_filter_expression(
  and: IResolvable | typing.List[BudgetsBudgetFilterExpressionAnd] = None,
  cost_categories: BudgetsBudgetFilterExpressionCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionDimensions = None,
  not: BudgetsBudgetFilterExpressionNot = None,
  or: IResolvable | typing.List[BudgetsBudgetFilterExpressionOr] = None,
  tags: BudgetsBudgetFilterExpressionTags = None
) -> None
```

###### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.and"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

###### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.costCategories"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

###### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.dimensions"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

###### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.not"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

###### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.or"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

###### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.tags"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

##### `put_notification` <a name="put_notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification"></a>

```python
def put_notification(
  value: IResolvable | typing.List[BudgetsBudgetNotification]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]

---

##### `put_planned_limit` <a name="put_planned_limit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit"></a>

```python
def put_planned_limit(
  value: IResolvable | typing.List[BudgetsBudgetPlannedLimit]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]

---

##### `reset_account_id` <a name="reset_account_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAccountId"></a>

```python
def reset_account_id() -> None
```

##### `reset_auto_adjust_data` <a name="reset_auto_adjust_data" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAutoAdjustData"></a>

```python
def reset_auto_adjust_data() -> None
```

##### `reset_billing_view_arn` <a name="reset_billing_view_arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetBillingViewArn"></a>

```python
def reset_billing_view_arn() -> None
```

##### `reset_cost_filter` <a name="reset_cost_filter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostFilter"></a>

```python
def reset_cost_filter() -> None
```

##### `reset_cost_types` <a name="reset_cost_types" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostTypes"></a>

```python
def reset_cost_types() -> None
```

##### `reset_filter_expression` <a name="reset_filter_expression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetFilterExpression"></a>

```python
def reset_filter_expression() -> None
```

##### `reset_id` <a name="reset_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_limit_amount` <a name="reset_limit_amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitAmount"></a>

```python
def reset_limit_amount() -> None
```

##### `reset_limit_unit` <a name="reset_limit_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitUnit"></a>

```python
def reset_limit_unit() -> None
```

##### `reset_metrics` <a name="reset_metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetMetrics"></a>

```python
def reset_metrics() -> None
```

##### `reset_name` <a name="reset_name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetName"></a>

```python
def reset_name() -> None
```

##### `reset_name_prefix` <a name="reset_name_prefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNamePrefix"></a>

```python
def reset_name_prefix() -> None
```

##### `reset_notification` <a name="reset_notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNotification"></a>

```python
def reset_notification() -> None
```

##### `reset_planned_limit` <a name="reset_planned_limit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetPlannedLimit"></a>

```python
def reset_planned_limit() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_tags_all` <a name="reset_tags_all" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTagsAll"></a>

```python
def reset_tags_all() -> None
```

##### `reset_time_period_end` <a name="reset_time_period_end" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodEnd"></a>

```python
def reset_time_period_end() -> None
```

##### `reset_time_period_start` <a name="reset_time_period_start" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodStart"></a>

```python
def reset_time_period_start() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudget.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudget.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudget.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudget.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the BudgetsBudget to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing BudgetsBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the BudgetsBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustData">auto_adjust_data</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference">BudgetsBudgetAutoAdjustDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilter">cost_filter</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList">BudgetsBudgetCostFilterList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypes">cost_types</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference">BudgetsBudgetCostTypesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpression">filter_expression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference">BudgetsBudgetFilterExpressionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notification">notification</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList">BudgetsBudgetNotificationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimit">planned_limit</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList">BudgetsBudgetPlannedLimitList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountIdInput">account_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustDataInput">auto_adjust_data_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArnInput">billing_view_arn_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetTypeInput">budget_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilterInput">cost_filter_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypesInput">cost_types_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpressionInput">filter_expression_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmountInput">limit_amount_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnitInput">limit_unit_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metricsInput">metrics_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefixInput">name_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notificationInput">notification_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimitInput">planned_limit_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAllInput">tags_all_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsInput">tags_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEndInput">time_period_end_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStartInput">time_period_start_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnitInput">time_unit_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountId">account_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArn">billing_view_arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetType">budget_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmount">limit_amount</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnit">limit_unit</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metrics">metrics</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefix">name_prefix</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAll">tags_all</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEnd">time_period_end</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStart">time_period_start</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnit">time_unit</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `auto_adjust_data`<sup>Required</sup> <a name="auto_adjust_data" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustData"></a>

```python
auto_adjust_data: BudgetsBudgetAutoAdjustDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference">BudgetsBudgetAutoAdjustDataOutputReference</a>

---

##### `cost_filter`<sup>Required</sup> <a name="cost_filter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilter"></a>

```python
cost_filter: BudgetsBudgetCostFilterList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList">BudgetsBudgetCostFilterList</a>

---

##### `cost_types`<sup>Required</sup> <a name="cost_types" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypes"></a>

```python
cost_types: BudgetsBudgetCostTypesOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference">BudgetsBudgetCostTypesOutputReference</a>

---

##### `filter_expression`<sup>Required</sup> <a name="filter_expression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpression"></a>

```python
filter_expression: BudgetsBudgetFilterExpressionOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference">BudgetsBudgetFilterExpressionOutputReference</a>

---

##### `notification`<sup>Required</sup> <a name="notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notification"></a>

```python
notification: BudgetsBudgetNotificationList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList">BudgetsBudgetNotificationList</a>

---

##### `planned_limit`<sup>Required</sup> <a name="planned_limit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimit"></a>

```python
planned_limit: BudgetsBudgetPlannedLimitList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList">BudgetsBudgetPlannedLimitList</a>

---

##### `account_id_input`<sup>Optional</sup> <a name="account_id_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountIdInput"></a>

```python
account_id_input: str
```

- *Type:* str

---

##### `auto_adjust_data_input`<sup>Optional</sup> <a name="auto_adjust_data_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustDataInput"></a>

```python
auto_adjust_data_input: BudgetsBudgetAutoAdjustData
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---

##### `billing_view_arn_input`<sup>Optional</sup> <a name="billing_view_arn_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArnInput"></a>

```python
billing_view_arn_input: str
```

- *Type:* str

---

##### `budget_type_input`<sup>Optional</sup> <a name="budget_type_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetTypeInput"></a>

```python
budget_type_input: str
```

- *Type:* str

---

##### `cost_filter_input`<sup>Optional</sup> <a name="cost_filter_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilterInput"></a>

```python
cost_filter_input: IResolvable | typing.List[BudgetsBudgetCostFilter]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]

---

##### `cost_types_input`<sup>Optional</sup> <a name="cost_types_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypesInput"></a>

```python
cost_types_input: BudgetsBudgetCostTypes
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---

##### `filter_expression_input`<sup>Optional</sup> <a name="filter_expression_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpressionInput"></a>

```python
filter_expression_input: BudgetsBudgetFilterExpression
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `limit_amount_input`<sup>Optional</sup> <a name="limit_amount_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmountInput"></a>

```python
limit_amount_input: str
```

- *Type:* str

---

##### `limit_unit_input`<sup>Optional</sup> <a name="limit_unit_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnitInput"></a>

```python
limit_unit_input: str
```

- *Type:* str

---

##### `metrics_input`<sup>Optional</sup> <a name="metrics_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metricsInput"></a>

```python
metrics_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `name_prefix_input`<sup>Optional</sup> <a name="name_prefix_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefixInput"></a>

```python
name_prefix_input: str
```

- *Type:* str

---

##### `notification_input`<sup>Optional</sup> <a name="notification_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notificationInput"></a>

```python
notification_input: IResolvable | typing.List[BudgetsBudgetNotification]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]

---

##### `planned_limit_input`<sup>Optional</sup> <a name="planned_limit_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimitInput"></a>

```python
planned_limit_input: IResolvable | typing.List[BudgetsBudgetPlannedLimit]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]

---

##### `tags_all_input`<sup>Optional</sup> <a name="tags_all_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAllInput"></a>

```python
tags_all_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsInput"></a>

```python
tags_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `time_period_end_input`<sup>Optional</sup> <a name="time_period_end_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEndInput"></a>

```python
time_period_end_input: str
```

- *Type:* str

---

##### `time_period_start_input`<sup>Optional</sup> <a name="time_period_start_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStartInput"></a>

```python
time_period_start_input: str
```

- *Type:* str

---

##### `time_unit_input`<sup>Optional</sup> <a name="time_unit_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnitInput"></a>

```python
time_unit_input: str
```

- *Type:* str

---

##### `account_id`<sup>Required</sup> <a name="account_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountId"></a>

```python
account_id: str
```

- *Type:* str

---

##### `billing_view_arn`<sup>Required</sup> <a name="billing_view_arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArn"></a>

```python
billing_view_arn: str
```

- *Type:* str

---

##### `budget_type`<sup>Required</sup> <a name="budget_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetType"></a>

```python
budget_type: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `limit_amount`<sup>Required</sup> <a name="limit_amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmount"></a>

```python
limit_amount: str
```

- *Type:* str

---

##### `limit_unit`<sup>Required</sup> <a name="limit_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnit"></a>

```python
limit_unit: str
```

- *Type:* str

---

##### `metrics`<sup>Required</sup> <a name="metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metrics"></a>

```python
metrics: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `name_prefix`<sup>Required</sup> <a name="name_prefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefix"></a>

```python
name_prefix: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `tags_all`<sup>Required</sup> <a name="tags_all" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAll"></a>

```python
tags_all: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `time_period_end`<sup>Required</sup> <a name="time_period_end" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEnd"></a>

```python
time_period_end: str
```

- *Type:* str

---

##### `time_period_start`<sup>Required</sup> <a name="time_period_start" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStart"></a>

```python
time_period_start: str
```

- *Type:* str

---

##### `time_unit`<sup>Required</sup> <a name="time_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnit"></a>

```python
time_unit: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### BudgetsBudgetAutoAdjustData <a name="BudgetsBudgetAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetAutoAdjustData(
  auto_adjust_type: str,
  historical_options: BudgetsBudgetAutoAdjustDataHistoricalOptions = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.autoAdjustType">auto_adjust_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type \| BudgetsBudget#auto_adjust_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.historicalOptions">historical_options</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | historical_options block. |

---

##### `auto_adjust_type`<sup>Required</sup> <a name="auto_adjust_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.autoAdjustType"></a>

```python
auto_adjust_type: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type | BudgetsBudget#auto_adjust_type}.

---

##### `historical_options`<sup>Optional</sup> <a name="historical_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.historicalOptions"></a>

```python
historical_options: BudgetsBudgetAutoAdjustDataHistoricalOptions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

historical_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#historical_options | BudgetsBudget#historical_options}

---

### BudgetsBudgetAutoAdjustDataHistoricalOptions <a name="BudgetsBudgetAutoAdjustDataHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions(
  budget_adjustment_period: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.property.budgetAdjustmentPeriod">budget_adjustment_period</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period \| BudgetsBudget#budget_adjustment_period}. |

---

##### `budget_adjustment_period`<sup>Required</sup> <a name="budget_adjustment_period" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.property.budgetAdjustmentPeriod"></a>

```python
budget_adjustment_period: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period | BudgetsBudget#budget_adjustment_period}.

---

### BudgetsBudgetConfig <a name="BudgetsBudgetConfig" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  budget_type: str,
  time_unit: str,
  account_id: str = None,
  auto_adjust_data: BudgetsBudgetAutoAdjustData = None,
  billing_view_arn: str = None,
  cost_filter: IResolvable | typing.List[BudgetsBudgetCostFilter] = None,
  cost_types: BudgetsBudgetCostTypes = None,
  filter_expression: BudgetsBudgetFilterExpression = None,
  id: str = None,
  limit_amount: str = None,
  limit_unit: str = None,
  metrics: typing.List[str] = None,
  name: str = None,
  name_prefix: str = None,
  notification: IResolvable | typing.List[BudgetsBudgetNotification] = None,
  planned_limit: IResolvable | typing.List[BudgetsBudgetPlannedLimit] = None,
  tags: typing.Mapping[str] = None,
  tags_all: typing.Mapping[str] = None,
  time_period_end: str = None,
  time_period_start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.budgetType">budget_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type \| BudgetsBudget#budget_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timeUnit">time_unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit \| BudgetsBudget#time_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.accountId">account_id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id \| BudgetsBudget#account_id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.autoAdjustData">auto_adjust_data</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | auto_adjust_data block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.billingViewArn">billing_view_arn</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn \| BudgetsBudget#billing_view_arn}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costFilter">cost_filter</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]</code> | cost_filter block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costTypes">cost_types</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | cost_types block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.filterExpression">filter_expression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | filter_expression block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id \| BudgetsBudget#id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitAmount">limit_amount</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount \| BudgetsBudget#limit_amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitUnit">limit_unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit \| BudgetsBudget#limit_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.metrics">metrics</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics \| BudgetsBudget#metrics}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.namePrefix">name_prefix</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix \| BudgetsBudget#name_prefix}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.notification">notification</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]</code> | notification block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.plannedLimit">planned_limit</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]</code> | planned_limit block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags \| BudgetsBudget#tags}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tagsAll">tags_all</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all \| BudgetsBudget#tags_all}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodEnd">time_period_end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end \| BudgetsBudget#time_period_end}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodStart">time_period_start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start \| BudgetsBudget#time_period_start}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `budget_type`<sup>Required</sup> <a name="budget_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.budgetType"></a>

```python
budget_type: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type | BudgetsBudget#budget_type}.

---

##### `time_unit`<sup>Required</sup> <a name="time_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timeUnit"></a>

```python
time_unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit | BudgetsBudget#time_unit}.

---

##### `account_id`<sup>Optional</sup> <a name="account_id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.accountId"></a>

```python
account_id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id | BudgetsBudget#account_id}.

---

##### `auto_adjust_data`<sup>Optional</sup> <a name="auto_adjust_data" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.autoAdjustData"></a>

```python
auto_adjust_data: BudgetsBudgetAutoAdjustData
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

auto_adjust_data block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_data | BudgetsBudget#auto_adjust_data}

---

##### `billing_view_arn`<sup>Optional</sup> <a name="billing_view_arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.billingViewArn"></a>

```python
billing_view_arn: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn | BudgetsBudget#billing_view_arn}.

---

##### `cost_filter`<sup>Optional</sup> <a name="cost_filter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costFilter"></a>

```python
cost_filter: IResolvable | typing.List[BudgetsBudgetCostFilter]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]

cost_filter block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_filter | BudgetsBudget#cost_filter}

---

##### `cost_types`<sup>Optional</sup> <a name="cost_types" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costTypes"></a>

```python
cost_types: BudgetsBudgetCostTypes
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

cost_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_types | BudgetsBudget#cost_types}

---

##### `filter_expression`<sup>Optional</sup> <a name="filter_expression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.filterExpression"></a>

```python
filter_expression: BudgetsBudgetFilterExpression
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

filter_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#filter_expression | BudgetsBudget#filter_expression}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id | BudgetsBudget#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `limit_amount`<sup>Optional</sup> <a name="limit_amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitAmount"></a>

```python
limit_amount: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount | BudgetsBudget#limit_amount}.

---

##### `limit_unit`<sup>Optional</sup> <a name="limit_unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitUnit"></a>

```python
limit_unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit | BudgetsBudget#limit_unit}.

---

##### `metrics`<sup>Optional</sup> <a name="metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.metrics"></a>

```python
metrics: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics | BudgetsBudget#metrics}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `name_prefix`<sup>Optional</sup> <a name="name_prefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.namePrefix"></a>

```python
name_prefix: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix | BudgetsBudget#name_prefix}.

---

##### `notification`<sup>Optional</sup> <a name="notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.notification"></a>

```python
notification: IResolvable | typing.List[BudgetsBudgetNotification]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]

notification block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification | BudgetsBudget#notification}

---

##### `planned_limit`<sup>Optional</sup> <a name="planned_limit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.plannedLimit"></a>

```python
planned_limit: IResolvable | typing.List[BudgetsBudgetPlannedLimit]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]

planned_limit block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#planned_limit | BudgetsBudget#planned_limit}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}.

---

##### `tags_all`<sup>Optional</sup> <a name="tags_all" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tagsAll"></a>

```python
tags_all: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all | BudgetsBudget#tags_all}.

---

##### `time_period_end`<sup>Optional</sup> <a name="time_period_end" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodEnd"></a>

```python
time_period_end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end | BudgetsBudget#time_period_end}.

---

##### `time_period_start`<sup>Optional</sup> <a name="time_period_start" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodStart"></a>

```python
time_period_start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start | BudgetsBudget#time_period_start}.

---

### BudgetsBudgetCostFilter <a name="BudgetsBudgetCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetCostFilter(
  name: str,
  values: typing.List[str]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetCostTypes <a name="BudgetsBudgetCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetCostTypes(
  include_credit: bool | IResolvable = None,
  include_discount: bool | IResolvable = None,
  include_other_subscription: bool | IResolvable = None,
  include_recurring: bool | IResolvable = None,
  include_refund: bool | IResolvable = None,
  include_subscription: bool | IResolvable = None,
  include_support: bool | IResolvable = None,
  include_tax: bool | IResolvable = None,
  include_upfront: bool | IResolvable = None,
  use_amortized: bool | IResolvable = None,
  use_blended: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeCredit">include_credit</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit \| BudgetsBudget#include_credit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeDiscount">include_discount</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount \| BudgetsBudget#include_discount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeOtherSubscription">include_other_subscription</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription \| BudgetsBudget#include_other_subscription}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRecurring">include_recurring</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring \| BudgetsBudget#include_recurring}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRefund">include_refund</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund \| BudgetsBudget#include_refund}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSubscription">include_subscription</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription \| BudgetsBudget#include_subscription}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSupport">include_support</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support \| BudgetsBudget#include_support}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeTax">include_tax</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax \| BudgetsBudget#include_tax}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeUpfront">include_upfront</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront \| BudgetsBudget#include_upfront}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useAmortized">use_amortized</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized \| BudgetsBudget#use_amortized}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useBlended">use_blended</a></code> | <code>bool \| cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended \| BudgetsBudget#use_blended}. |

---

##### `include_credit`<sup>Optional</sup> <a name="include_credit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeCredit"></a>

```python
include_credit: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit | BudgetsBudget#include_credit}.

---

##### `include_discount`<sup>Optional</sup> <a name="include_discount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeDiscount"></a>

```python
include_discount: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount | BudgetsBudget#include_discount}.

---

##### `include_other_subscription`<sup>Optional</sup> <a name="include_other_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeOtherSubscription"></a>

```python
include_other_subscription: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription | BudgetsBudget#include_other_subscription}.

---

##### `include_recurring`<sup>Optional</sup> <a name="include_recurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRecurring"></a>

```python
include_recurring: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring | BudgetsBudget#include_recurring}.

---

##### `include_refund`<sup>Optional</sup> <a name="include_refund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRefund"></a>

```python
include_refund: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund | BudgetsBudget#include_refund}.

---

##### `include_subscription`<sup>Optional</sup> <a name="include_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSubscription"></a>

```python
include_subscription: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription | BudgetsBudget#include_subscription}.

---

##### `include_support`<sup>Optional</sup> <a name="include_support" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSupport"></a>

```python
include_support: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support | BudgetsBudget#include_support}.

---

##### `include_tax`<sup>Optional</sup> <a name="include_tax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeTax"></a>

```python
include_tax: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax | BudgetsBudget#include_tax}.

---

##### `include_upfront`<sup>Optional</sup> <a name="include_upfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeUpfront"></a>

```python
include_upfront: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront | BudgetsBudget#include_upfront}.

---

##### `use_amortized`<sup>Optional</sup> <a name="use_amortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useAmortized"></a>

```python
use_amortized: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized | BudgetsBudget#use_amortized}.

---

##### `use_blended`<sup>Optional</sup> <a name="use_blended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useBlended"></a>

```python
use_blended: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended | BudgetsBudget#use_blended}.

---

### BudgetsBudgetFilterExpression <a name="BudgetsBudgetFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpression(
  and: IResolvable | typing.List[BudgetsBudgetFilterExpressionAnd] = None,
  cost_categories: BudgetsBudgetFilterExpressionCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionDimensions = None,
  not: BudgetsBudgetFilterExpressionNot = None,
  or: IResolvable | typing.List[BudgetsBudgetFilterExpressionOr] = None,
  tags: BudgetsBudgetFilterExpressionTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.and">and</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.or">or</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.and"></a>

```python
and: IResolvable | typing.List[BudgetsBudgetFilterExpressionAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.or"></a>

```python
or: IResolvable | typing.List[BudgetsBudgetFilterExpressionOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAnd <a name="BudgetsBudgetFilterExpressionAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAnd(
  and: IResolvable | typing.List[BudgetsBudgetFilterExpressionAndAnd] = None,
  cost_categories: BudgetsBudgetFilterExpressionAndCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionAndDimensions = None,
  not: BudgetsBudgetFilterExpressionAndNot = None,
  or: IResolvable | typing.List[BudgetsBudgetFilterExpressionAndOr] = None,
  tags: BudgetsBudgetFilterExpressionAndTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.and">and</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd">BudgetsBudgetFilterExpressionAndAnd</a>]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories">BudgetsBudgetFilterExpressionAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions">BudgetsBudgetFilterExpressionAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot">BudgetsBudgetFilterExpressionAndNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.or">or</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr">BudgetsBudgetFilterExpressionAndOr</a>]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags">BudgetsBudgetFilterExpressionAndTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.and"></a>

```python
and: IResolvable | typing.List[BudgetsBudgetFilterExpressionAndAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd">BudgetsBudgetFilterExpressionAndAnd</a>]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionAndCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories">BudgetsBudgetFilterExpressionAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionAndDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions">BudgetsBudgetFilterExpressionAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionAndNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot">BudgetsBudgetFilterExpressionAndNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.or"></a>

```python
or: IResolvable | typing.List[BudgetsBudgetFilterExpressionAndOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr">BudgetsBudgetFilterExpressionAndOr</a>]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionAndTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags">BudgetsBudgetFilterExpressionAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndAnd <a name="BudgetsBudgetFilterExpressionAndAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndAnd(
  cost_categories: BudgetsBudgetFilterExpressionAndAndCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionAndAndDimensions = None,
  tags: BudgetsBudgetFilterExpressionAndAndTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories">BudgetsBudgetFilterExpressionAndAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions">BudgetsBudgetFilterExpressionAndAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags">BudgetsBudgetFilterExpressionAndAndTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionAndAndCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories">BudgetsBudgetFilterExpressionAndAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionAndAndDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions">BudgetsBudgetFilterExpressionAndAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionAndAndTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags">BudgetsBudgetFilterExpressionAndAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndAndCostCategories <a name="BudgetsBudgetFilterExpressionAndAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndAndDimensions <a name="BudgetsBudgetFilterExpressionAndAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndAndTags <a name="BudgetsBudgetFilterExpressionAndAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndCostCategories <a name="BudgetsBudgetFilterExpressionAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndDimensions <a name="BudgetsBudgetFilterExpressionAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndNot <a name="BudgetsBudgetFilterExpressionAndNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndNot(
  cost_categories: BudgetsBudgetFilterExpressionAndNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionAndNotDimensions = None,
  tags: BudgetsBudgetFilterExpressionAndNotTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories">BudgetsBudgetFilterExpressionAndNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions">BudgetsBudgetFilterExpressionAndNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags">BudgetsBudgetFilterExpressionAndNotTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionAndNotCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories">BudgetsBudgetFilterExpressionAndNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionAndNotDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions">BudgetsBudgetFilterExpressionAndNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionAndNotTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags">BudgetsBudgetFilterExpressionAndNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndNotCostCategories <a name="BudgetsBudgetFilterExpressionAndNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndNotDimensions <a name="BudgetsBudgetFilterExpressionAndNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndNotTags <a name="BudgetsBudgetFilterExpressionAndNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndOr <a name="BudgetsBudgetFilterExpressionAndOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndOr(
  cost_categories: BudgetsBudgetFilterExpressionAndOrCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionAndOrDimensions = None,
  tags: BudgetsBudgetFilterExpressionAndOrTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories">BudgetsBudgetFilterExpressionAndOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions">BudgetsBudgetFilterExpressionAndOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags">BudgetsBudgetFilterExpressionAndOrTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionAndOrCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories">BudgetsBudgetFilterExpressionAndOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionAndOrDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions">BudgetsBudgetFilterExpressionAndOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionAndOrTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags">BudgetsBudgetFilterExpressionAndOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndOrCostCategories <a name="BudgetsBudgetFilterExpressionAndOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndOrDimensions <a name="BudgetsBudgetFilterExpressionAndOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndOrTags <a name="BudgetsBudgetFilterExpressionAndOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndTags <a name="BudgetsBudgetFilterExpressionAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionAndTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionCostCategories <a name="BudgetsBudgetFilterExpressionCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionDimensions <a name="BudgetsBudgetFilterExpressionDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNot <a name="BudgetsBudgetFilterExpressionNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNot(
  and: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotAnd] = None,
  cost_categories: BudgetsBudgetFilterExpressionNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionNotDimensions = None,
  not: BudgetsBudgetFilterExpressionNotNot = None,
  or: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotOr] = None,
  tags: BudgetsBudgetFilterExpressionNotTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.and">and</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.or">or</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.and"></a>

```python
and: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionNotCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionNotDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionNotNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.or"></a>

```python
or: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionNotTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotAnd <a name="BudgetsBudgetFilterExpressionNotAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotAnd(
  cost_categories: BudgetsBudgetFilterExpressionNotAndCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionNotAndDimensions = None,
  tags: BudgetsBudgetFilterExpressionNotAndTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories">BudgetsBudgetFilterExpressionNotAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions">BudgetsBudgetFilterExpressionNotAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags">BudgetsBudgetFilterExpressionNotAndTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionNotAndCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories">BudgetsBudgetFilterExpressionNotAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionNotAndDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions">BudgetsBudgetFilterExpressionNotAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionNotAndTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags">BudgetsBudgetFilterExpressionNotAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotAndCostCategories <a name="BudgetsBudgetFilterExpressionNotAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotAndDimensions <a name="BudgetsBudgetFilterExpressionNotAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotAndTags <a name="BudgetsBudgetFilterExpressionNotAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotCostCategories <a name="BudgetsBudgetFilterExpressionNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotDimensions <a name="BudgetsBudgetFilterExpressionNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotNot <a name="BudgetsBudgetFilterExpressionNotNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotNot(
  cost_categories: BudgetsBudgetFilterExpressionNotNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionNotNotDimensions = None,
  tags: BudgetsBudgetFilterExpressionNotNotTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionNotNotCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionNotNotDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionNotNotTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotNotCostCategories <a name="BudgetsBudgetFilterExpressionNotNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotNotDimensions <a name="BudgetsBudgetFilterExpressionNotNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotNotTags <a name="BudgetsBudgetFilterExpressionNotNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotOr <a name="BudgetsBudgetFilterExpressionNotOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotOr(
  cost_categories: BudgetsBudgetFilterExpressionNotOrCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionNotOrDimensions = None,
  tags: BudgetsBudgetFilterExpressionNotOrTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories">BudgetsBudgetFilterExpressionNotOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions">BudgetsBudgetFilterExpressionNotOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags">BudgetsBudgetFilterExpressionNotOrTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionNotOrCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories">BudgetsBudgetFilterExpressionNotOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionNotOrDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions">BudgetsBudgetFilterExpressionNotOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionNotOrTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags">BudgetsBudgetFilterExpressionNotOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotOrCostCategories <a name="BudgetsBudgetFilterExpressionNotOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotOrDimensions <a name="BudgetsBudgetFilterExpressionNotOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotOrTags <a name="BudgetsBudgetFilterExpressionNotOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotTags <a name="BudgetsBudgetFilterExpressionNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOr <a name="BudgetsBudgetFilterExpressionOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOr(
  and: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrAnd] = None,
  cost_categories: BudgetsBudgetFilterExpressionOrCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionOrDimensions = None,
  not: BudgetsBudgetFilterExpressionOrNot = None,
  or: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrOr] = None,
  tags: BudgetsBudgetFilterExpressionOrTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.and">and</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.or">or</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.and"></a>

```python
and: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionOrCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionOrDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionOrNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.or"></a>

```python
or: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionOrTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrAnd <a name="BudgetsBudgetFilterExpressionOrAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrAnd(
  cost_categories: BudgetsBudgetFilterExpressionOrAndCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionOrAndDimensions = None,
  tags: BudgetsBudgetFilterExpressionOrAndTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories">BudgetsBudgetFilterExpressionOrAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions">BudgetsBudgetFilterExpressionOrAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags">BudgetsBudgetFilterExpressionOrAndTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionOrAndCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories">BudgetsBudgetFilterExpressionOrAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionOrAndDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions">BudgetsBudgetFilterExpressionOrAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionOrAndTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags">BudgetsBudgetFilterExpressionOrAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrAndCostCategories <a name="BudgetsBudgetFilterExpressionOrAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrAndDimensions <a name="BudgetsBudgetFilterExpressionOrAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrAndTags <a name="BudgetsBudgetFilterExpressionOrAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrCostCategories <a name="BudgetsBudgetFilterExpressionOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrDimensions <a name="BudgetsBudgetFilterExpressionOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrNot <a name="BudgetsBudgetFilterExpressionOrNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrNot(
  cost_categories: BudgetsBudgetFilterExpressionOrNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionOrNotDimensions = None,
  tags: BudgetsBudgetFilterExpressionOrNotTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionOrNotCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionOrNotDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionOrNotTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrNotCostCategories <a name="BudgetsBudgetFilterExpressionOrNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrNotDimensions <a name="BudgetsBudgetFilterExpressionOrNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrNotTags <a name="BudgetsBudgetFilterExpressionOrNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrOr <a name="BudgetsBudgetFilterExpressionOrOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOr(
  cost_categories: BudgetsBudgetFilterExpressionOrOrCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionOrOrDimensions = None,
  tags: BudgetsBudgetFilterExpressionOrOrTags = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a></code> | tags block. |

---

##### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionOrOrCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionOrOrDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionOrOrTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrOrCostCategories <a name="BudgetsBudgetFilterExpressionOrOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrOrDimensions <a name="BudgetsBudgetFilterExpressionOrOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrOrTags <a name="BudgetsBudgetFilterExpressionOrOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrTags <a name="BudgetsBudgetFilterExpressionOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionTags <a name="BudgetsBudgetFilterExpressionTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionTags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.values">values</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetNotification <a name="BudgetsBudgetNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetNotification(
  comparison_operator: str,
  notification_type: str,
  threshold: typing.Union[int, float],
  threshold_type: str,
  subscriber_email_addresses: typing.List[str] = None,
  subscriber_sns_topic_arns: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.comparisonOperator">comparison_operator</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator \| BudgetsBudget#comparison_operator}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.notificationType">notification_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type \| BudgetsBudget#notification_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold \| BudgetsBudget#threshold}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.thresholdType">threshold_type</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type \| BudgetsBudget#threshold_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberEmailAddresses">subscriber_email_addresses</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses \| BudgetsBudget#subscriber_email_addresses}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberSnsTopicArns">subscriber_sns_topic_arns</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns \| BudgetsBudget#subscriber_sns_topic_arns}. |

---

##### `comparison_operator`<sup>Required</sup> <a name="comparison_operator" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.comparisonOperator"></a>

```python
comparison_operator: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator | BudgetsBudget#comparison_operator}.

---

##### `notification_type`<sup>Required</sup> <a name="notification_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.notificationType"></a>

```python
notification_type: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type | BudgetsBudget#notification_type}.

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold | BudgetsBudget#threshold}.

---

##### `threshold_type`<sup>Required</sup> <a name="threshold_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.thresholdType"></a>

```python
threshold_type: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type | BudgetsBudget#threshold_type}.

---

##### `subscriber_email_addresses`<sup>Optional</sup> <a name="subscriber_email_addresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberEmailAddresses"></a>

```python
subscriber_email_addresses: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses | BudgetsBudget#subscriber_email_addresses}.

---

##### `subscriber_sns_topic_arns`<sup>Optional</sup> <a name="subscriber_sns_topic_arns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberSnsTopicArns"></a>

```python
subscriber_sns_topic_arns: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns | BudgetsBudget#subscriber_sns_topic_arns}.

---

### BudgetsBudgetPlannedLimit <a name="BudgetsBudgetPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetPlannedLimit(
  amount: str,
  start_time: str,
  unit: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.amount">amount</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount \| BudgetsBudget#amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.startTime">start_time</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time \| BudgetsBudget#start_time}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit \| BudgetsBudget#unit}. |

---

##### `amount`<sup>Required</sup> <a name="amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.amount"></a>

```python
amount: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount | BudgetsBudget#amount}.

---

##### `start_time`<sup>Required</sup> <a name="start_time" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.startTime"></a>

```python
start_time: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time | BudgetsBudget#start_time}.

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit | BudgetsBudget#unit}.

---

## Classes <a name="Classes" id="Classes"></a>

### BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference <a name="BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.lookbackAvailablePeriods">lookback_available_periods</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriodInput">budget_adjustment_period_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriod">budget_adjustment_period</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `lookback_available_periods`<sup>Required</sup> <a name="lookback_available_periods" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.lookbackAvailablePeriods"></a>

```python
lookback_available_periods: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `budget_adjustment_period_input`<sup>Optional</sup> <a name="budget_adjustment_period_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriodInput"></a>

```python
budget_adjustment_period_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `budget_adjustment_period`<sup>Required</sup> <a name="budget_adjustment_period" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriod"></a>

```python
budget_adjustment_period: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetAutoAdjustDataHistoricalOptions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---


### BudgetsBudgetAutoAdjustDataOutputReference <a name="BudgetsBudgetAutoAdjustDataOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions">put_historical_options</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resetHistoricalOptions">reset_historical_options</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_historical_options` <a name="put_historical_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions"></a>

```python
def put_historical_options(
  budget_adjustment_period: typing.Union[int, float]
) -> None
```

###### `budget_adjustment_period`<sup>Required</sup> <a name="budget_adjustment_period" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions.parameter.budgetAdjustmentPeriod"></a>

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period | BudgetsBudget#budget_adjustment_period}.

---

##### `reset_historical_options` <a name="reset_historical_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resetHistoricalOptions"></a>

```python
def reset_historical_options() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptions">historical_options</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference">BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.lastAutoAdjustTime">last_auto_adjust_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustTypeInput">auto_adjust_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptionsInput">historical_options_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustType">auto_adjust_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `historical_options`<sup>Required</sup> <a name="historical_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptions"></a>

```python
historical_options: BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference">BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference</a>

---

##### `last_auto_adjust_time`<sup>Required</sup> <a name="last_auto_adjust_time" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.lastAutoAdjustTime"></a>

```python
last_auto_adjust_time: str
```

- *Type:* str

---

##### `auto_adjust_type_input`<sup>Optional</sup> <a name="auto_adjust_type_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustTypeInput"></a>

```python
auto_adjust_type_input: str
```

- *Type:* str

---

##### `historical_options_input`<sup>Optional</sup> <a name="historical_options_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptionsInput"></a>

```python
historical_options_input: BudgetsBudgetAutoAdjustDataHistoricalOptions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---

##### `auto_adjust_type`<sup>Required</sup> <a name="auto_adjust_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustType"></a>

```python
auto_adjust_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetAutoAdjustData
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---


### BudgetsBudgetCostFilterList <a name="BudgetsBudgetCostFilterList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetCostFilterList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> BudgetsBudgetCostFilterOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[BudgetsBudgetCostFilter]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>]

---


### BudgetsBudgetCostFilterOutputReference <a name="BudgetsBudgetCostFilterOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetCostFilterOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.valuesInput">values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.values">values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `values_input`<sup>Optional</sup> <a name="values_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.valuesInput"></a>

```python
values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BudgetsBudgetCostFilter
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>

---


### BudgetsBudgetCostTypesOutputReference <a name="BudgetsBudgetCostTypesOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetCostTypesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeCredit">reset_include_credit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeDiscount">reset_include_discount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeOtherSubscription">reset_include_other_subscription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRecurring">reset_include_recurring</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRefund">reset_include_refund</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSubscription">reset_include_subscription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSupport">reset_include_support</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeTax">reset_include_tax</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeUpfront">reset_include_upfront</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseAmortized">reset_use_amortized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseBlended">reset_use_blended</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_include_credit` <a name="reset_include_credit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeCredit"></a>

```python
def reset_include_credit() -> None
```

##### `reset_include_discount` <a name="reset_include_discount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeDiscount"></a>

```python
def reset_include_discount() -> None
```

##### `reset_include_other_subscription` <a name="reset_include_other_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeOtherSubscription"></a>

```python
def reset_include_other_subscription() -> None
```

##### `reset_include_recurring` <a name="reset_include_recurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRecurring"></a>

```python
def reset_include_recurring() -> None
```

##### `reset_include_refund` <a name="reset_include_refund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRefund"></a>

```python
def reset_include_refund() -> None
```

##### `reset_include_subscription` <a name="reset_include_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSubscription"></a>

```python
def reset_include_subscription() -> None
```

##### `reset_include_support` <a name="reset_include_support" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSupport"></a>

```python
def reset_include_support() -> None
```

##### `reset_include_tax` <a name="reset_include_tax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeTax"></a>

```python
def reset_include_tax() -> None
```

##### `reset_include_upfront` <a name="reset_include_upfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeUpfront"></a>

```python
def reset_include_upfront() -> None
```

##### `reset_use_amortized` <a name="reset_use_amortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseAmortized"></a>

```python
def reset_use_amortized() -> None
```

##### `reset_use_blended` <a name="reset_use_blended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseBlended"></a>

```python
def reset_use_blended() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCreditInput">include_credit_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscountInput">include_discount_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscriptionInput">include_other_subscription_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurringInput">include_recurring_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefundInput">include_refund_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscriptionInput">include_subscription_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupportInput">include_support_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTaxInput">include_tax_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfrontInput">include_upfront_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortizedInput">use_amortized_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlendedInput">use_blended_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCredit">include_credit</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscount">include_discount</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscription">include_other_subscription</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurring">include_recurring</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefund">include_refund</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscription">include_subscription</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupport">include_support</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTax">include_tax</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfront">include_upfront</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortized">use_amortized</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlended">use_blended</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `include_credit_input`<sup>Optional</sup> <a name="include_credit_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCreditInput"></a>

```python
include_credit_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_discount_input`<sup>Optional</sup> <a name="include_discount_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscountInput"></a>

```python
include_discount_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_other_subscription_input`<sup>Optional</sup> <a name="include_other_subscription_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscriptionInput"></a>

```python
include_other_subscription_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_recurring_input`<sup>Optional</sup> <a name="include_recurring_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurringInput"></a>

```python
include_recurring_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_refund_input`<sup>Optional</sup> <a name="include_refund_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefundInput"></a>

```python
include_refund_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_subscription_input`<sup>Optional</sup> <a name="include_subscription_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscriptionInput"></a>

```python
include_subscription_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_support_input`<sup>Optional</sup> <a name="include_support_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupportInput"></a>

```python
include_support_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_tax_input`<sup>Optional</sup> <a name="include_tax_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTaxInput"></a>

```python
include_tax_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_upfront_input`<sup>Optional</sup> <a name="include_upfront_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfrontInput"></a>

```python
include_upfront_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `use_amortized_input`<sup>Optional</sup> <a name="use_amortized_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortizedInput"></a>

```python
use_amortized_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `use_blended_input`<sup>Optional</sup> <a name="use_blended_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlendedInput"></a>

```python
use_blended_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_credit`<sup>Required</sup> <a name="include_credit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCredit"></a>

```python
include_credit: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_discount`<sup>Required</sup> <a name="include_discount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscount"></a>

```python
include_discount: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_other_subscription`<sup>Required</sup> <a name="include_other_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscription"></a>

```python
include_other_subscription: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_recurring`<sup>Required</sup> <a name="include_recurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurring"></a>

```python
include_recurring: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_refund`<sup>Required</sup> <a name="include_refund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefund"></a>

```python
include_refund: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_subscription`<sup>Required</sup> <a name="include_subscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscription"></a>

```python
include_subscription: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_support`<sup>Required</sup> <a name="include_support" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupport"></a>

```python
include_support: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_tax`<sup>Required</sup> <a name="include_tax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTax"></a>

```python
include_tax: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `include_upfront`<sup>Required</sup> <a name="include_upfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfront"></a>

```python
include_upfront: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `use_amortized`<sup>Required</sup> <a name="use_amortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortized"></a>

```python
use_amortized: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `use_blended`<sup>Required</sup> <a name="use_blended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlended"></a>

```python
use_blended: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetCostTypes
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---


### BudgetsBudgetFilterExpressionDimensionsOutputReference <a name="BudgetsBudgetFilterExpressionDimensionsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resetMatchOptions">reset_match_options</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_match_options` <a name="reset_match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resetMatchOptions"></a>

```python
def reset_match_options() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptionsInput">match_options_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.valuesInput">values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.values">values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `match_options_input`<sup>Optional</sup> <a name="match_options_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptionsInput"></a>

```python
match_options_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `values_input`<sup>Optional</sup> <a name="values_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.valuesInput"></a>

```python
values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `match_options`<sup>Required</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetFilterExpressionDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---


### BudgetsBudgetFilterExpressionNotOutputReference <a name="BudgetsBudgetFilterExpressionNotOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd">put_and</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories">put_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions">put_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot">put_not</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr">put_or</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetAnd">reset_and</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetCostCategories">reset_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetDimensions">reset_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetNot">reset_not</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetOr">reset_or</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_and` <a name="put_and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd"></a>

```python
def put_and(
  value: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotAnd]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>]

---

##### `put_cost_categories` <a name="put_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories"></a>

```python
def put_cost_categories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `put_dimensions` <a name="put_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions"></a>

```python
def put_dimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `put_not` <a name="put_not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot"></a>

```python
def put_not(
  cost_categories: BudgetsBudgetFilterExpressionNotNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionNotNotDimensions = None,
  tags: BudgetsBudgetFilterExpressionNotNotTags = None
) -> None
```

###### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot.parameter.costCategories"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

###### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot.parameter.dimensions"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

###### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot.parameter.tags"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

##### `put_or` <a name="put_or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr"></a>

```python
def put_or(
  value: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotOr]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>]

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags"></a>

```python
def put_tags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `reset_and` <a name="reset_and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetAnd"></a>

```python
def reset_and() -> None
```

##### `reset_cost_categories` <a name="reset_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetCostCategories"></a>

```python
def reset_cost_categories() -> None
```

##### `reset_dimensions` <a name="reset_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetDimensions"></a>

```python
def reset_dimensions() -> None
```

##### `reset_not` <a name="reset_not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetNot"></a>

```python
def reset_not() -> None
```

##### `reset_or` <a name="reset_or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetOr"></a>

```python
def reset_or() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.and">and</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.or">or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.andInput">and_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategoriesInput">cost_categories_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensionsInput">dimensions_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.notInput">not_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.orInput">or_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tagsInput">tags_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `and`<sup>Required</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.and"></a>

```python
and: BudgetsBudgetFilterExpressionOrOrList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `cost_categories`<sup>Required</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionDimensionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `not`<sup>Required</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionOrNotOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a>

---

##### `or`<sup>Required</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.or"></a>

```python
or: BudgetsBudgetFilterExpressionOrOrList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `and_input`<sup>Optional</sup> <a name="and_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.andInput"></a>

```python
and_input: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>]

---

##### `cost_categories_input`<sup>Optional</sup> <a name="cost_categories_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategoriesInput"></a>

```python
cost_categories_input: BudgetsBudgetFilterExpressionNotCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

---

##### `dimensions_input`<sup>Optional</sup> <a name="dimensions_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensionsInput"></a>

```python
dimensions_input: BudgetsBudgetFilterExpressionNotDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

---

##### `not_input`<sup>Optional</sup> <a name="not_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.notInput"></a>

```python
not_input: BudgetsBudgetFilterExpressionNotNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

---

##### `or_input`<sup>Optional</sup> <a name="or_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.orInput"></a>

```python
or_input: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tagsInput"></a>

```python
tags_input: BudgetsBudgetFilterExpressionNotTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetFilterExpressionNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---


### BudgetsBudgetFilterExpressionOrList <a name="BudgetsBudgetFilterExpressionOrList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> BudgetsBudgetFilterExpressionOrOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[BudgetsBudgetFilterExpressionOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]

---


### BudgetsBudgetFilterExpressionOrNotOutputReference <a name="BudgetsBudgetFilterExpressionOrNotOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories">put_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions">put_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetCostCategories">reset_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetDimensions">reset_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cost_categories` <a name="put_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories"></a>

```python
def put_cost_categories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `put_dimensions` <a name="put_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions"></a>

```python
def put_dimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags"></a>

```python
def put_tags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `reset_cost_categories` <a name="reset_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetCostCategories"></a>

```python
def reset_cost_categories() -> None
```

##### `reset_dimensions` <a name="reset_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetDimensions"></a>

```python
def reset_dimensions() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategoriesInput">cost_categories_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensionsInput">dimensions_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tagsInput">tags_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cost_categories`<sup>Required</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionDimensionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `cost_categories_input`<sup>Optional</sup> <a name="cost_categories_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategoriesInput"></a>

```python
cost_categories_input: BudgetsBudgetFilterExpressionOrNotCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

---

##### `dimensions_input`<sup>Optional</sup> <a name="dimensions_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensionsInput"></a>

```python
dimensions_input: BudgetsBudgetFilterExpressionOrNotDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tagsInput"></a>

```python
tags_input: BudgetsBudgetFilterExpressionOrNotTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetFilterExpressionOrNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---


### BudgetsBudgetFilterExpressionOrOrList <a name="BudgetsBudgetFilterExpressionOrOrList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOrList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> BudgetsBudgetFilterExpressionOrOrOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]

---


### BudgetsBudgetFilterExpressionOrOrOutputReference <a name="BudgetsBudgetFilterExpressionOrOrOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories">put_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions">put_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetCostCategories">reset_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetDimensions">reset_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_cost_categories` <a name="put_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories"></a>

```python
def put_cost_categories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `put_dimensions` <a name="put_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions"></a>

```python
def put_dimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags"></a>

```python
def put_tags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `reset_cost_categories` <a name="reset_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetCostCategories"></a>

```python
def reset_cost_categories() -> None
```

##### `reset_dimensions` <a name="reset_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetDimensions"></a>

```python
def reset_dimensions() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategoriesInput">cost_categories_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensionsInput">dimensions_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tagsInput">tags_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cost_categories`<sup>Required</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionDimensionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `cost_categories_input`<sup>Optional</sup> <a name="cost_categories_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategoriesInput"></a>

```python
cost_categories_input: BudgetsBudgetFilterExpressionOrOrCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

---

##### `dimensions_input`<sup>Optional</sup> <a name="dimensions_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensionsInput"></a>

```python
dimensions_input: BudgetsBudgetFilterExpressionOrOrDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tagsInput"></a>

```python
tags_input: BudgetsBudgetFilterExpressionOrOrTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BudgetsBudgetFilterExpressionOrOr
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>

---


### BudgetsBudgetFilterExpressionOrOutputReference <a name="BudgetsBudgetFilterExpressionOrOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd">put_and</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories">put_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions">put_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot">put_not</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr">put_or</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetAnd">reset_and</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetCostCategories">reset_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetDimensions">reset_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetNot">reset_not</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetOr">reset_or</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_and` <a name="put_and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd"></a>

```python
def put_and(
  value: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrAnd]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>]

---

##### `put_cost_categories` <a name="put_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories"></a>

```python
def put_cost_categories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `put_dimensions` <a name="put_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions"></a>

```python
def put_dimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `put_not` <a name="put_not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot"></a>

```python
def put_not(
  cost_categories: BudgetsBudgetFilterExpressionOrNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionOrNotDimensions = None,
  tags: BudgetsBudgetFilterExpressionOrNotTags = None
) -> None
```

###### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot.parameter.costCategories"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

###### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot.parameter.dimensions"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

###### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot.parameter.tags"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

##### `put_or` <a name="put_or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr"></a>

```python
def put_or(
  value: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrOr]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags"></a>

```python
def put_tags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `reset_and` <a name="reset_and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetAnd"></a>

```python
def reset_and() -> None
```

##### `reset_cost_categories` <a name="reset_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetCostCategories"></a>

```python
def reset_cost_categories() -> None
```

##### `reset_dimensions` <a name="reset_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetDimensions"></a>

```python
def reset_dimensions() -> None
```

##### `reset_not` <a name="reset_not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetNot"></a>

```python
def reset_not() -> None
```

##### `reset_or` <a name="reset_or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetOr"></a>

```python
def reset_or() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.and">and</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.or">or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.andInput">and_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategoriesInput">cost_categories_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensionsInput">dimensions_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.notInput">not_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.orInput">or_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tagsInput">tags_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `and`<sup>Required</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.and"></a>

```python
and: BudgetsBudgetFilterExpressionOrOrList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `cost_categories`<sup>Required</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionDimensionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `not`<sup>Required</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionOrNotOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a>

---

##### `or`<sup>Required</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.or"></a>

```python
or: BudgetsBudgetFilterExpressionOrOrList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `and_input`<sup>Optional</sup> <a name="and_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.andInput"></a>

```python
and_input: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>]

---

##### `cost_categories_input`<sup>Optional</sup> <a name="cost_categories_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategoriesInput"></a>

```python
cost_categories_input: BudgetsBudgetFilterExpressionOrCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

---

##### `dimensions_input`<sup>Optional</sup> <a name="dimensions_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensionsInput"></a>

```python
dimensions_input: BudgetsBudgetFilterExpressionOrDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

---

##### `not_input`<sup>Optional</sup> <a name="not_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.notInput"></a>

```python
not_input: BudgetsBudgetFilterExpressionOrNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---

##### `or_input`<sup>Optional</sup> <a name="or_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.orInput"></a>

```python
or_input: IResolvable | typing.List[BudgetsBudgetFilterExpressionOrOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tagsInput"></a>

```python
tags_input: BudgetsBudgetFilterExpressionOrTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BudgetsBudgetFilterExpressionOr
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>

---


### BudgetsBudgetFilterExpressionOutputReference <a name="BudgetsBudgetFilterExpressionOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd">put_and</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories">put_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions">put_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot">put_not</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr">put_or</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags">put_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetAnd">reset_and</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetCostCategories">reset_cost_categories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetDimensions">reset_dimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetNot">reset_not</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetOr">reset_or</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetTags">reset_tags</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_and` <a name="put_and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd"></a>

```python
def put_and(
  value: IResolvable | typing.List[BudgetsBudgetFilterExpressionAnd]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>]

---

##### `put_cost_categories` <a name="put_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories"></a>

```python
def put_cost_categories(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `put_dimensions` <a name="put_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions"></a>

```python
def put_dimensions(
  key: str,
  values: typing.List[str],
  match_options: typing.List[str] = None
) -> None
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `put_not` <a name="put_not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot"></a>

```python
def put_not(
  and: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotAnd] = None,
  cost_categories: BudgetsBudgetFilterExpressionNotCostCategories = None,
  dimensions: BudgetsBudgetFilterExpressionNotDimensions = None,
  not: BudgetsBudgetFilterExpressionNotNot = None,
  or: IResolvable | typing.List[BudgetsBudgetFilterExpressionNotOr] = None,
  tags: BudgetsBudgetFilterExpressionNotTags = None
) -> None
```

###### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.and"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

###### `cost_categories`<sup>Optional</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.costCategories"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

###### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.dimensions"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

###### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.not"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

###### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.or"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

###### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.tags"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

##### `put_or` <a name="put_or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr"></a>

```python
def put_or(
  value: IResolvable | typing.List[BudgetsBudgetFilterExpressionOr]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]

---

##### `put_tags` <a name="put_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags"></a>

```python
def put_tags(
  key: str = None,
  match_options: typing.List[str] = None,
  values: typing.List[str] = None
) -> None
```

###### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags.parameter.key"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

###### `match_options`<sup>Optional</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags.parameter.matchOptions"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

###### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags.parameter.values"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `reset_and` <a name="reset_and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetAnd"></a>

```python
def reset_and() -> None
```

##### `reset_cost_categories` <a name="reset_cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetCostCategories"></a>

```python
def reset_cost_categories() -> None
```

##### `reset_dimensions` <a name="reset_dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetDimensions"></a>

```python
def reset_dimensions() -> None
```

##### `reset_not` <a name="reset_not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetNot"></a>

```python
def reset_not() -> None
```

##### `reset_or` <a name="reset_or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetOr"></a>

```python
def reset_or() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetTags"></a>

```python
def reset_tags() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.and">and</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategories">cost_categories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference">BudgetsBudgetFilterExpressionNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.or">or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.andInput">and_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategoriesInput">cost_categories_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensionsInput">dimensions_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.notInput">not_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.orInput">or_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tagsInput">tags_input</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `and`<sup>Required</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.and"></a>

```python
and: BudgetsBudgetFilterExpressionOrList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a>

---

##### `cost_categories`<sup>Required</sup> <a name="cost_categories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategories"></a>

```python
cost_categories: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensions"></a>

```python
dimensions: BudgetsBudgetFilterExpressionDimensionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `not`<sup>Required</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.not"></a>

```python
not: BudgetsBudgetFilterExpressionNotOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference">BudgetsBudgetFilterExpressionNotOutputReference</a>

---

##### `or`<sup>Required</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.or"></a>

```python
or: BudgetsBudgetFilterExpressionOrList
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tags"></a>

```python
tags: BudgetsBudgetFilterExpressionTagsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `and_input`<sup>Optional</sup> <a name="and_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.andInput"></a>

```python
and_input: IResolvable | typing.List[BudgetsBudgetFilterExpressionAnd]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>]

---

##### `cost_categories_input`<sup>Optional</sup> <a name="cost_categories_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategoriesInput"></a>

```python
cost_categories_input: BudgetsBudgetFilterExpressionCostCategories
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

---

##### `dimensions_input`<sup>Optional</sup> <a name="dimensions_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensionsInput"></a>

```python
dimensions_input: BudgetsBudgetFilterExpressionDimensions
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---

##### `not_input`<sup>Optional</sup> <a name="not_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.notInput"></a>

```python
not_input: BudgetsBudgetFilterExpressionNot
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---

##### `or_input`<sup>Optional</sup> <a name="or_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.orInput"></a>

```python
or_input: IResolvable | typing.List[BudgetsBudgetFilterExpressionOr]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>]

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tagsInput"></a>

```python
tags_input: BudgetsBudgetFilterExpressionTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetFilterExpression
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---


### BudgetsBudgetFilterExpressionTagsOutputReference <a name="BudgetsBudgetFilterExpressionTagsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetKey">reset_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetMatchOptions">reset_match_options</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetValues">reset_values</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_key` <a name="reset_key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetKey"></a>

```python
def reset_key() -> None
```

##### `reset_match_options` <a name="reset_match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetMatchOptions"></a>

```python
def reset_match_options() -> None
```

##### `reset_values` <a name="reset_values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetValues"></a>

```python
def reset_values() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptionsInput">match_options_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.valuesInput">values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptions">match_options</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.values">values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `match_options_input`<sup>Optional</sup> <a name="match_options_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptionsInput"></a>

```python
match_options_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `values_input`<sup>Optional</sup> <a name="values_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.valuesInput"></a>

```python
values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `match_options`<sup>Required</sup> <a name="match_options" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptions"></a>

```python
match_options: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.internalValue"></a>

```python
internal_value: BudgetsBudgetFilterExpressionTags
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---


### BudgetsBudgetNotificationList <a name="BudgetsBudgetNotificationList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetNotificationList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> BudgetsBudgetNotificationOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[BudgetsBudgetNotification]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>]

---


### BudgetsBudgetNotificationOutputReference <a name="BudgetsBudgetNotificationOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetNotificationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberEmailAddresses">reset_subscriber_email_addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberSnsTopicArns">reset_subscriber_sns_topic_arns</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_subscriber_email_addresses` <a name="reset_subscriber_email_addresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberEmailAddresses"></a>

```python
def reset_subscriber_email_addresses() -> None
```

##### `reset_subscriber_sns_topic_arns` <a name="reset_subscriber_sns_topic_arns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberSnsTopicArns"></a>

```python
def reset_subscriber_sns_topic_arns() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperatorInput">comparison_operator_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationTypeInput">notification_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddressesInput">subscriber_email_addresses_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArnsInput">subscriber_sns_topic_arns_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdInput">threshold_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdTypeInput">threshold_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperator">comparison_operator</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationType">notification_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddresses">subscriber_email_addresses</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArns">subscriber_sns_topic_arns</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.threshold">threshold</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdType">threshold_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comparison_operator_input`<sup>Optional</sup> <a name="comparison_operator_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperatorInput"></a>

```python
comparison_operator_input: str
```

- *Type:* str

---

##### `notification_type_input`<sup>Optional</sup> <a name="notification_type_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationTypeInput"></a>

```python
notification_type_input: str
```

- *Type:* str

---

##### `subscriber_email_addresses_input`<sup>Optional</sup> <a name="subscriber_email_addresses_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddressesInput"></a>

```python
subscriber_email_addresses_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `subscriber_sns_topic_arns_input`<sup>Optional</sup> <a name="subscriber_sns_topic_arns_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArnsInput"></a>

```python
subscriber_sns_topic_arns_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `threshold_input`<sup>Optional</sup> <a name="threshold_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdInput"></a>

```python
threshold_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_type_input`<sup>Optional</sup> <a name="threshold_type_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdTypeInput"></a>

```python
threshold_type_input: str
```

- *Type:* str

---

##### `comparison_operator`<sup>Required</sup> <a name="comparison_operator" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperator"></a>

```python
comparison_operator: str
```

- *Type:* str

---

##### `notification_type`<sup>Required</sup> <a name="notification_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationType"></a>

```python
notification_type: str
```

- *Type:* str

---

##### `subscriber_email_addresses`<sup>Required</sup> <a name="subscriber_email_addresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddresses"></a>

```python
subscriber_email_addresses: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `subscriber_sns_topic_arns`<sup>Required</sup> <a name="subscriber_sns_topic_arns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArns"></a>

```python
subscriber_sns_topic_arns: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.threshold"></a>

```python
threshold: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `threshold_type`<sup>Required</sup> <a name="threshold_type" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdType"></a>

```python
threshold_type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BudgetsBudgetNotification
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>

---


### BudgetsBudgetPlannedLimitList <a name="BudgetsBudgetPlannedLimitList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetPlannedLimitList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> BudgetsBudgetPlannedLimitOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[BudgetsBudgetPlannedLimit]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>]

---


### BudgetsBudgetPlannedLimitOutputReference <a name="BudgetsBudgetPlannedLimitOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import budgets_budget

budgetsBudget.BudgetsBudgetPlannedLimitOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amountInput">amount_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTimeInput">start_time_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unitInput">unit_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amount">amount</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTime">start_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unit">unit</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `amount_input`<sup>Optional</sup> <a name="amount_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amountInput"></a>

```python
amount_input: str
```

- *Type:* str

---

##### `start_time_input`<sup>Optional</sup> <a name="start_time_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTimeInput"></a>

```python
start_time_input: str
```

- *Type:* str

---

##### `unit_input`<sup>Optional</sup> <a name="unit_input" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unitInput"></a>

```python
unit_input: str
```

- *Type:* str

---

##### `amount`<sup>Required</sup> <a name="amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amount"></a>

```python
amount: str
```

- *Type:* str

---

##### `start_time`<sup>Required</sup> <a name="start_time" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTime"></a>

```python
start_time: str
```

- *Type:* str

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unit"></a>

```python
unit: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BudgetsBudgetPlannedLimit
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>

---



