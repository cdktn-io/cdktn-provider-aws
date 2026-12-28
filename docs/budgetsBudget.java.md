# `budgetsBudget` Submodule <a name="`budgetsBudget` Submodule" id="@cdktn/provider-aws.budgetsBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### BudgetsBudget <a name="BudgetsBudget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget | aws_budgets_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudget;

BudgetsBudget.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .budgetType(java.lang.String)
    .timeUnit(java.lang.String)
//  .accountId(java.lang.String)
//  .autoAdjustData(BudgetsBudgetAutoAdjustData)
//  .billingViewArn(java.lang.String)
//  .costFilter(IResolvable|java.util.List<BudgetsBudgetCostFilter>)
//  .costTypes(BudgetsBudgetCostTypes)
//  .filterExpression(BudgetsBudgetFilterExpression)
//  .id(java.lang.String)
//  .limitAmount(java.lang.String)
//  .limitUnit(java.lang.String)
//  .metrics(java.util.List<java.lang.String>)
//  .name(java.lang.String)
//  .namePrefix(java.lang.String)
//  .notification(IResolvable|java.util.List<BudgetsBudgetNotification>)
//  .plannedLimit(IResolvable|java.util.List<BudgetsBudgetPlannedLimit>)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .tagsAll(java.util.Map<java.lang.String, java.lang.String>)
//  .timePeriodEnd(java.lang.String)
//  .timePeriodStart(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.budgetType">budgetType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type \| BudgetsBudget#budget_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timeUnit">timeUnit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit \| BudgetsBudget#time_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.accountId">accountId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id \| BudgetsBudget#account_id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.autoAdjustData">autoAdjustData</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | auto_adjust_data block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.billingViewArn">billingViewArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn \| BudgetsBudget#billing_view_arn}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costFilter">costFilter</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>></code> | cost_filter block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costTypes">costTypes</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | cost_types block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.filterExpression">filterExpression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | filter_expression block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id \| BudgetsBudget#id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitAmount">limitAmount</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount \| BudgetsBudget#limit_amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitUnit">limitUnit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit \| BudgetsBudget#limit_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.metrics">metrics</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics \| BudgetsBudget#metrics}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.namePrefix">namePrefix</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix \| BudgetsBudget#name_prefix}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.notification">notification</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>></code> | notification block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.plannedLimit">plannedLimit</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>></code> | planned_limit block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags \| BudgetsBudget#tags}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tagsAll">tagsAll</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all \| BudgetsBudget#tags_all}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodEnd">timePeriodEnd</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end \| BudgetsBudget#time_period_end}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodStart">timePeriodStart</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start \| BudgetsBudget#time_period_start}. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `budgetType`<sup>Required</sup> <a name="budgetType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.budgetType"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type | BudgetsBudget#budget_type}.

---

##### `timeUnit`<sup>Required</sup> <a name="timeUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timeUnit"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit | BudgetsBudget#time_unit}.

---

##### `accountId`<sup>Optional</sup> <a name="accountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.accountId"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id | BudgetsBudget#account_id}.

---

##### `autoAdjustData`<sup>Optional</sup> <a name="autoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.autoAdjustData"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

auto_adjust_data block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_data | BudgetsBudget#auto_adjust_data}

---

##### `billingViewArn`<sup>Optional</sup> <a name="billingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.billingViewArn"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn | BudgetsBudget#billing_view_arn}.

---

##### `costFilter`<sup>Optional</sup> <a name="costFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costFilter"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>>

cost_filter block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_filter | BudgetsBudget#cost_filter}

---

##### `costTypes`<sup>Optional</sup> <a name="costTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.costTypes"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

cost_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_types | BudgetsBudget#cost_types}

---

##### `filterExpression`<sup>Optional</sup> <a name="filterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.filterExpression"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

filter_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#filter_expression | BudgetsBudget#filter_expression}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id | BudgetsBudget#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `limitAmount`<sup>Optional</sup> <a name="limitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitAmount"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount | BudgetsBudget#limit_amount}.

---

##### `limitUnit`<sup>Optional</sup> <a name="limitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.limitUnit"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit | BudgetsBudget#limit_unit}.

---

##### `metrics`<sup>Optional</sup> <a name="metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.metrics"></a>

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics | BudgetsBudget#metrics}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `namePrefix`<sup>Optional</sup> <a name="namePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.namePrefix"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix | BudgetsBudget#name_prefix}.

---

##### `notification`<sup>Optional</sup> <a name="notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.notification"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>>

notification block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification | BudgetsBudget#notification}

---

##### `plannedLimit`<sup>Optional</sup> <a name="plannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.plannedLimit"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>>

planned_limit block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#planned_limit | BudgetsBudget#planned_limit}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tags"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}.

---

##### `tagsAll`<sup>Optional</sup> <a name="tagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.tagsAll"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all | BudgetsBudget#tags_all}.

---

##### `timePeriodEnd`<sup>Optional</sup> <a name="timePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodEnd"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end | BudgetsBudget#time_period_end}.

---

##### `timePeriodStart`<sup>Optional</sup> <a name="timePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.timePeriodStart"></a>

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start | BudgetsBudget#time_period_start}.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData">putAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter">putCostFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes">putCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression">putFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification">putNotification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit">putPlannedLimit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAccountId">resetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAutoAdjustData">resetAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetBillingViewArn">resetBillingViewArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostFilter">resetCostFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostTypes">resetCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetFilterExpression">resetFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitAmount">resetLimitAmount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitUnit">resetLimitUnit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetMetrics">resetMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNamePrefix">resetNamePrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNotification">resetNotification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetPlannedLimit">resetPlannedLimit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTagsAll">resetTagsAll</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodEnd">resetTimePeriodEnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodStart">resetTimePeriodStart</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAutoAdjustData` <a name="putAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData"></a>

```java
public void putAutoAdjustData(BudgetsBudgetAutoAdjustData value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---

##### `putCostFilter` <a name="putCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter"></a>

```java
public void putCostFilter(IResolvable|java.util.List<BudgetsBudgetCostFilter> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>>

---

##### `putCostTypes` <a name="putCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes"></a>

```java
public void putCostTypes(BudgetsBudgetCostTypes value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---

##### `putFilterExpression` <a name="putFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression"></a>

```java
public void putFilterExpression(BudgetsBudgetFilterExpression value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---

##### `putNotification` <a name="putNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification"></a>

```java
public void putNotification(IResolvable|java.util.List<BudgetsBudgetNotification> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>>

---

##### `putPlannedLimit` <a name="putPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit"></a>

```java
public void putPlannedLimit(IResolvable|java.util.List<BudgetsBudgetPlannedLimit> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>>

---

##### `resetAccountId` <a name="resetAccountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAccountId"></a>

```java
public void resetAccountId()
```

##### `resetAutoAdjustData` <a name="resetAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAutoAdjustData"></a>

```java
public void resetAutoAdjustData()
```

##### `resetBillingViewArn` <a name="resetBillingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetBillingViewArn"></a>

```java
public void resetBillingViewArn()
```

##### `resetCostFilter` <a name="resetCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostFilter"></a>

```java
public void resetCostFilter()
```

##### `resetCostTypes` <a name="resetCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostTypes"></a>

```java
public void resetCostTypes()
```

##### `resetFilterExpression` <a name="resetFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetFilterExpression"></a>

```java
public void resetFilterExpression()
```

##### `resetId` <a name="resetId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetId"></a>

```java
public void resetId()
```

##### `resetLimitAmount` <a name="resetLimitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitAmount"></a>

```java
public void resetLimitAmount()
```

##### `resetLimitUnit` <a name="resetLimitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitUnit"></a>

```java
public void resetLimitUnit()
```

##### `resetMetrics` <a name="resetMetrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetMetrics"></a>

```java
public void resetMetrics()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetName"></a>

```java
public void resetName()
```

##### `resetNamePrefix` <a name="resetNamePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNamePrefix"></a>

```java
public void resetNamePrefix()
```

##### `resetNotification` <a name="resetNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNotification"></a>

```java
public void resetNotification()
```

##### `resetPlannedLimit` <a name="resetPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetPlannedLimit"></a>

```java
public void resetPlannedLimit()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTags"></a>

```java
public void resetTags()
```

##### `resetTagsAll` <a name="resetTagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTagsAll"></a>

```java
public void resetTagsAll()
```

##### `resetTimePeriodEnd` <a name="resetTimePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodEnd"></a>

```java
public void resetTimePeriodEnd()
```

##### `resetTimePeriodStart` <a name="resetTimePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodStart"></a>

```java
public void resetTimePeriodStart()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudget;

BudgetsBudget.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudget;

BudgetsBudget.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudget;

BudgetsBudget.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudget;

BudgetsBudget.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),BudgetsBudget.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the BudgetsBudget to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing BudgetsBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the BudgetsBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustData">autoAdjustData</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference">BudgetsBudgetAutoAdjustDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilter">costFilter</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList">BudgetsBudgetCostFilterList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypes">costTypes</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference">BudgetsBudgetCostTypesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpression">filterExpression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference">BudgetsBudgetFilterExpressionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notification">notification</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList">BudgetsBudgetNotificationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimit">plannedLimit</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList">BudgetsBudgetPlannedLimitList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountIdInput">accountIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustDataInput">autoAdjustDataInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArnInput">billingViewArnInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetTypeInput">budgetTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilterInput">costFilterInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypesInput">costTypesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpressionInput">filterExpressionInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmountInput">limitAmountInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnitInput">limitUnitInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metricsInput">metricsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefixInput">namePrefixInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notificationInput">notificationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimitInput">plannedLimitInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAllInput">tagsAllInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsInput">tagsInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEndInput">timePeriodEndInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStartInput">timePeriodStartInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnitInput">timeUnitInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountId">accountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArn">billingViewArn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetType">budgetType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmount">limitAmount</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnit">limitUnit</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metrics">metrics</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefix">namePrefix</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAll">tagsAll</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEnd">timePeriodEnd</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStart">timePeriodStart</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnit">timeUnit</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `autoAdjustData`<sup>Required</sup> <a name="autoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustData"></a>

```java
public BudgetsBudgetAutoAdjustDataOutputReference getAutoAdjustData();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference">BudgetsBudgetAutoAdjustDataOutputReference</a>

---

##### `costFilter`<sup>Required</sup> <a name="costFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilter"></a>

```java
public BudgetsBudgetCostFilterList getCostFilter();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList">BudgetsBudgetCostFilterList</a>

---

##### `costTypes`<sup>Required</sup> <a name="costTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypes"></a>

```java
public BudgetsBudgetCostTypesOutputReference getCostTypes();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference">BudgetsBudgetCostTypesOutputReference</a>

---

##### `filterExpression`<sup>Required</sup> <a name="filterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpression"></a>

```java
public BudgetsBudgetFilterExpressionOutputReference getFilterExpression();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference">BudgetsBudgetFilterExpressionOutputReference</a>

---

##### `notification`<sup>Required</sup> <a name="notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notification"></a>

```java
public BudgetsBudgetNotificationList getNotification();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList">BudgetsBudgetNotificationList</a>

---

##### `plannedLimit`<sup>Required</sup> <a name="plannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimit"></a>

```java
public BudgetsBudgetPlannedLimitList getPlannedLimit();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList">BudgetsBudgetPlannedLimitList</a>

---

##### `accountIdInput`<sup>Optional</sup> <a name="accountIdInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountIdInput"></a>

```java
public java.lang.String getAccountIdInput();
```

- *Type:* java.lang.String

---

##### `autoAdjustDataInput`<sup>Optional</sup> <a name="autoAdjustDataInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustDataInput"></a>

```java
public BudgetsBudgetAutoAdjustData getAutoAdjustDataInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---

##### `billingViewArnInput`<sup>Optional</sup> <a name="billingViewArnInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArnInput"></a>

```java
public java.lang.String getBillingViewArnInput();
```

- *Type:* java.lang.String

---

##### `budgetTypeInput`<sup>Optional</sup> <a name="budgetTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetTypeInput"></a>

```java
public java.lang.String getBudgetTypeInput();
```

- *Type:* java.lang.String

---

##### `costFilterInput`<sup>Optional</sup> <a name="costFilterInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilterInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetCostFilter> getCostFilterInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>>

---

##### `costTypesInput`<sup>Optional</sup> <a name="costTypesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypesInput"></a>

```java
public BudgetsBudgetCostTypes getCostTypesInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---

##### `filterExpressionInput`<sup>Optional</sup> <a name="filterExpressionInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpressionInput"></a>

```java
public BudgetsBudgetFilterExpression getFilterExpressionInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `limitAmountInput`<sup>Optional</sup> <a name="limitAmountInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmountInput"></a>

```java
public java.lang.String getLimitAmountInput();
```

- *Type:* java.lang.String

---

##### `limitUnitInput`<sup>Optional</sup> <a name="limitUnitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnitInput"></a>

```java
public java.lang.String getLimitUnitInput();
```

- *Type:* java.lang.String

---

##### `metricsInput`<sup>Optional</sup> <a name="metricsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metricsInput"></a>

```java
public java.util.List<java.lang.String> getMetricsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `namePrefixInput`<sup>Optional</sup> <a name="namePrefixInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefixInput"></a>

```java
public java.lang.String getNamePrefixInput();
```

- *Type:* java.lang.String

---

##### `notificationInput`<sup>Optional</sup> <a name="notificationInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notificationInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetNotification> getNotificationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>>

---

##### `plannedLimitInput`<sup>Optional</sup> <a name="plannedLimitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimitInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetPlannedLimit> getPlannedLimitInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>>

---

##### `tagsAllInput`<sup>Optional</sup> <a name="tagsAllInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAllInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsAllInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `timePeriodEndInput`<sup>Optional</sup> <a name="timePeriodEndInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEndInput"></a>

```java
public java.lang.String getTimePeriodEndInput();
```

- *Type:* java.lang.String

---

##### `timePeriodStartInput`<sup>Optional</sup> <a name="timePeriodStartInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStartInput"></a>

```java
public java.lang.String getTimePeriodStartInput();
```

- *Type:* java.lang.String

---

##### `timeUnitInput`<sup>Optional</sup> <a name="timeUnitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnitInput"></a>

```java
public java.lang.String getTimeUnitInput();
```

- *Type:* java.lang.String

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountId"></a>

```java
public java.lang.String getAccountId();
```

- *Type:* java.lang.String

---

##### `billingViewArn`<sup>Required</sup> <a name="billingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArn"></a>

```java
public java.lang.String getBillingViewArn();
```

- *Type:* java.lang.String

---

##### `budgetType`<sup>Required</sup> <a name="budgetType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetType"></a>

```java
public java.lang.String getBudgetType();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `limitAmount`<sup>Required</sup> <a name="limitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmount"></a>

```java
public java.lang.String getLimitAmount();
```

- *Type:* java.lang.String

---

##### `limitUnit`<sup>Required</sup> <a name="limitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnit"></a>

```java
public java.lang.String getLimitUnit();
```

- *Type:* java.lang.String

---

##### `metrics`<sup>Required</sup> <a name="metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metrics"></a>

```java
public java.util.List<java.lang.String> getMetrics();
```

- *Type:* java.util.List<java.lang.String>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `namePrefix`<sup>Required</sup> <a name="namePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefix"></a>

```java
public java.lang.String getNamePrefix();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `tagsAll`<sup>Required</sup> <a name="tagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAll"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsAll();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `timePeriodEnd`<sup>Required</sup> <a name="timePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEnd"></a>

```java
public java.lang.String getTimePeriodEnd();
```

- *Type:* java.lang.String

---

##### `timePeriodStart`<sup>Required</sup> <a name="timePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStart"></a>

```java
public java.lang.String getTimePeriodStart();
```

- *Type:* java.lang.String

---

##### `timeUnit`<sup>Required</sup> <a name="timeUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnit"></a>

```java
public java.lang.String getTimeUnit();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### BudgetsBudgetAutoAdjustData <a name="BudgetsBudgetAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetAutoAdjustData;

BudgetsBudgetAutoAdjustData.builder()
    .autoAdjustType(java.lang.String)
//  .historicalOptions(BudgetsBudgetAutoAdjustDataHistoricalOptions)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.autoAdjustType">autoAdjustType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type \| BudgetsBudget#auto_adjust_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.historicalOptions">historicalOptions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | historical_options block. |

---

##### `autoAdjustType`<sup>Required</sup> <a name="autoAdjustType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.autoAdjustType"></a>

```java
public java.lang.String getAutoAdjustType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type | BudgetsBudget#auto_adjust_type}.

---

##### `historicalOptions`<sup>Optional</sup> <a name="historicalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.historicalOptions"></a>

```java
public BudgetsBudgetAutoAdjustDataHistoricalOptions getHistoricalOptions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

historical_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#historical_options | BudgetsBudget#historical_options}

---

### BudgetsBudgetAutoAdjustDataHistoricalOptions <a name="BudgetsBudgetAutoAdjustDataHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetAutoAdjustDataHistoricalOptions;

BudgetsBudgetAutoAdjustDataHistoricalOptions.builder()
    .budgetAdjustmentPeriod(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.property.budgetAdjustmentPeriod">budgetAdjustmentPeriod</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period \| BudgetsBudget#budget_adjustment_period}. |

---

##### `budgetAdjustmentPeriod`<sup>Required</sup> <a name="budgetAdjustmentPeriod" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.property.budgetAdjustmentPeriod"></a>

```java
public java.lang.Number getBudgetAdjustmentPeriod();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period | BudgetsBudget#budget_adjustment_period}.

---

### BudgetsBudgetConfig <a name="BudgetsBudgetConfig" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetConfig;

BudgetsBudgetConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .budgetType(java.lang.String)
    .timeUnit(java.lang.String)
//  .accountId(java.lang.String)
//  .autoAdjustData(BudgetsBudgetAutoAdjustData)
//  .billingViewArn(java.lang.String)
//  .costFilter(IResolvable|java.util.List<BudgetsBudgetCostFilter>)
//  .costTypes(BudgetsBudgetCostTypes)
//  .filterExpression(BudgetsBudgetFilterExpression)
//  .id(java.lang.String)
//  .limitAmount(java.lang.String)
//  .limitUnit(java.lang.String)
//  .metrics(java.util.List<java.lang.String>)
//  .name(java.lang.String)
//  .namePrefix(java.lang.String)
//  .notification(IResolvable|java.util.List<BudgetsBudgetNotification>)
//  .plannedLimit(IResolvable|java.util.List<BudgetsBudgetPlannedLimit>)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .tagsAll(java.util.Map<java.lang.String, java.lang.String>)
//  .timePeriodEnd(java.lang.String)
//  .timePeriodStart(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.budgetType">budgetType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type \| BudgetsBudget#budget_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timeUnit">timeUnit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit \| BudgetsBudget#time_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.accountId">accountId</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id \| BudgetsBudget#account_id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.autoAdjustData">autoAdjustData</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | auto_adjust_data block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.billingViewArn">billingViewArn</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn \| BudgetsBudget#billing_view_arn}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costFilter">costFilter</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>></code> | cost_filter block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costTypes">costTypes</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | cost_types block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.filterExpression">filterExpression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | filter_expression block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.id">id</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id \| BudgetsBudget#id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitAmount">limitAmount</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount \| BudgetsBudget#limit_amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitUnit">limitUnit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit \| BudgetsBudget#limit_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.metrics">metrics</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics \| BudgetsBudget#metrics}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.namePrefix">namePrefix</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix \| BudgetsBudget#name_prefix}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.notification">notification</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>></code> | notification block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.plannedLimit">plannedLimit</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>></code> | planned_limit block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags \| BudgetsBudget#tags}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tagsAll">tagsAll</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all \| BudgetsBudget#tags_all}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodEnd">timePeriodEnd</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end \| BudgetsBudget#time_period_end}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodStart">timePeriodStart</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start \| BudgetsBudget#time_period_start}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `budgetType`<sup>Required</sup> <a name="budgetType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.budgetType"></a>

```java
public java.lang.String getBudgetType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type | BudgetsBudget#budget_type}.

---

##### `timeUnit`<sup>Required</sup> <a name="timeUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timeUnit"></a>

```java
public java.lang.String getTimeUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit | BudgetsBudget#time_unit}.

---

##### `accountId`<sup>Optional</sup> <a name="accountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.accountId"></a>

```java
public java.lang.String getAccountId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id | BudgetsBudget#account_id}.

---

##### `autoAdjustData`<sup>Optional</sup> <a name="autoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.autoAdjustData"></a>

```java
public BudgetsBudgetAutoAdjustData getAutoAdjustData();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

auto_adjust_data block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_data | BudgetsBudget#auto_adjust_data}

---

##### `billingViewArn`<sup>Optional</sup> <a name="billingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.billingViewArn"></a>

```java
public java.lang.String getBillingViewArn();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn | BudgetsBudget#billing_view_arn}.

---

##### `costFilter`<sup>Optional</sup> <a name="costFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costFilter"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetCostFilter> getCostFilter();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>>

cost_filter block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_filter | BudgetsBudget#cost_filter}

---

##### `costTypes`<sup>Optional</sup> <a name="costTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costTypes"></a>

```java
public BudgetsBudgetCostTypes getCostTypes();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

cost_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_types | BudgetsBudget#cost_types}

---

##### `filterExpression`<sup>Optional</sup> <a name="filterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.filterExpression"></a>

```java
public BudgetsBudgetFilterExpression getFilterExpression();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

filter_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#filter_expression | BudgetsBudget#filter_expression}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id | BudgetsBudget#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `limitAmount`<sup>Optional</sup> <a name="limitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitAmount"></a>

```java
public java.lang.String getLimitAmount();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount | BudgetsBudget#limit_amount}.

---

##### `limitUnit`<sup>Optional</sup> <a name="limitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitUnit"></a>

```java
public java.lang.String getLimitUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit | BudgetsBudget#limit_unit}.

---

##### `metrics`<sup>Optional</sup> <a name="metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.metrics"></a>

```java
public java.util.List<java.lang.String> getMetrics();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics | BudgetsBudget#metrics}.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `namePrefix`<sup>Optional</sup> <a name="namePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.namePrefix"></a>

```java
public java.lang.String getNamePrefix();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix | BudgetsBudget#name_prefix}.

---

##### `notification`<sup>Optional</sup> <a name="notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.notification"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetNotification> getNotification();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>>

notification block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification | BudgetsBudget#notification}

---

##### `plannedLimit`<sup>Optional</sup> <a name="plannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.plannedLimit"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetPlannedLimit> getPlannedLimit();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>>

planned_limit block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#planned_limit | BudgetsBudget#planned_limit}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}.

---

##### `tagsAll`<sup>Optional</sup> <a name="tagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tagsAll"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsAll();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all | BudgetsBudget#tags_all}.

---

##### `timePeriodEnd`<sup>Optional</sup> <a name="timePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodEnd"></a>

```java
public java.lang.String getTimePeriodEnd();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end | BudgetsBudget#time_period_end}.

---

##### `timePeriodStart`<sup>Optional</sup> <a name="timePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodStart"></a>

```java
public java.lang.String getTimePeriodStart();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start | BudgetsBudget#time_period_start}.

---

### BudgetsBudgetCostFilter <a name="BudgetsBudgetCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetCostFilter;

BudgetsBudgetCostFilter.builder()
    .name(java.lang.String)
    .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.name">name</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetCostTypes <a name="BudgetsBudgetCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetCostTypes;

BudgetsBudgetCostTypes.builder()
//  .includeCredit(java.lang.Boolean|IResolvable)
//  .includeDiscount(java.lang.Boolean|IResolvable)
//  .includeOtherSubscription(java.lang.Boolean|IResolvable)
//  .includeRecurring(java.lang.Boolean|IResolvable)
//  .includeRefund(java.lang.Boolean|IResolvable)
//  .includeSubscription(java.lang.Boolean|IResolvable)
//  .includeSupport(java.lang.Boolean|IResolvable)
//  .includeTax(java.lang.Boolean|IResolvable)
//  .includeUpfront(java.lang.Boolean|IResolvable)
//  .useAmortized(java.lang.Boolean|IResolvable)
//  .useBlended(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeCredit">includeCredit</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit \| BudgetsBudget#include_credit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeDiscount">includeDiscount</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount \| BudgetsBudget#include_discount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeOtherSubscription">includeOtherSubscription</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription \| BudgetsBudget#include_other_subscription}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRecurring">includeRecurring</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring \| BudgetsBudget#include_recurring}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRefund">includeRefund</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund \| BudgetsBudget#include_refund}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSubscription">includeSubscription</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription \| BudgetsBudget#include_subscription}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSupport">includeSupport</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support \| BudgetsBudget#include_support}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeTax">includeTax</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax \| BudgetsBudget#include_tax}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeUpfront">includeUpfront</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront \| BudgetsBudget#include_upfront}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useAmortized">useAmortized</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized \| BudgetsBudget#use_amortized}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useBlended">useBlended</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended \| BudgetsBudget#use_blended}. |

---

##### `includeCredit`<sup>Optional</sup> <a name="includeCredit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeCredit"></a>

```java
public java.lang.Boolean|IResolvable getIncludeCredit();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit | BudgetsBudget#include_credit}.

---

##### `includeDiscount`<sup>Optional</sup> <a name="includeDiscount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeDiscount"></a>

```java
public java.lang.Boolean|IResolvable getIncludeDiscount();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount | BudgetsBudget#include_discount}.

---

##### `includeOtherSubscription`<sup>Optional</sup> <a name="includeOtherSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeOtherSubscription"></a>

```java
public java.lang.Boolean|IResolvable getIncludeOtherSubscription();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription | BudgetsBudget#include_other_subscription}.

---

##### `includeRecurring`<sup>Optional</sup> <a name="includeRecurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRecurring"></a>

```java
public java.lang.Boolean|IResolvable getIncludeRecurring();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring | BudgetsBudget#include_recurring}.

---

##### `includeRefund`<sup>Optional</sup> <a name="includeRefund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRefund"></a>

```java
public java.lang.Boolean|IResolvable getIncludeRefund();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund | BudgetsBudget#include_refund}.

---

##### `includeSubscription`<sup>Optional</sup> <a name="includeSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSubscription"></a>

```java
public java.lang.Boolean|IResolvable getIncludeSubscription();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription | BudgetsBudget#include_subscription}.

---

##### `includeSupport`<sup>Optional</sup> <a name="includeSupport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSupport"></a>

```java
public java.lang.Boolean|IResolvable getIncludeSupport();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support | BudgetsBudget#include_support}.

---

##### `includeTax`<sup>Optional</sup> <a name="includeTax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeTax"></a>

```java
public java.lang.Boolean|IResolvable getIncludeTax();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax | BudgetsBudget#include_tax}.

---

##### `includeUpfront`<sup>Optional</sup> <a name="includeUpfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeUpfront"></a>

```java
public java.lang.Boolean|IResolvable getIncludeUpfront();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront | BudgetsBudget#include_upfront}.

---

##### `useAmortized`<sup>Optional</sup> <a name="useAmortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useAmortized"></a>

```java
public java.lang.Boolean|IResolvable getUseAmortized();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized | BudgetsBudget#use_amortized}.

---

##### `useBlended`<sup>Optional</sup> <a name="useBlended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useBlended"></a>

```java
public java.lang.Boolean|IResolvable getUseBlended();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended | BudgetsBudget#use_blended}.

---

### BudgetsBudgetFilterExpression <a name="BudgetsBudgetFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpression;

BudgetsBudgetFilterExpression.builder()
//  .and(IResolvable|java.util.List<BudgetsBudgetFilterExpressionAnd>)
//  .costCategories(BudgetsBudgetFilterExpressionCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionDimensions)
//  .not(BudgetsBudgetFilterExpressionNot)
//  .or(IResolvable|java.util.List<BudgetsBudgetFilterExpressionOr>)
//  .tags(BudgetsBudgetFilterExpressionTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.and">and</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>></code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.or">or</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>></code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.and"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionAnd> getAnd();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>>

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.not"></a>

```java
public BudgetsBudgetFilterExpressionNot getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.or"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOr> getOr();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>>

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAnd <a name="BudgetsBudgetFilterExpressionAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAnd;

BudgetsBudgetFilterExpressionAnd.builder()
//  .and(IResolvable|java.util.List<BudgetsBudgetFilterExpressionAndAnd>)
//  .costCategories(BudgetsBudgetFilterExpressionAndCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionAndDimensions)
//  .not(BudgetsBudgetFilterExpressionAndNot)
//  .or(IResolvable|java.util.List<BudgetsBudgetFilterExpressionAndOr>)
//  .tags(BudgetsBudgetFilterExpressionAndTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.and">and</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd">BudgetsBudgetFilterExpressionAndAnd</a>></code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories">BudgetsBudgetFilterExpressionAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions">BudgetsBudgetFilterExpressionAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot">BudgetsBudgetFilterExpressionAndNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.or">or</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr">BudgetsBudgetFilterExpressionAndOr</a>></code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags">BudgetsBudgetFilterExpressionAndTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.and"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionAndAnd> getAnd();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd">BudgetsBudgetFilterExpressionAndAnd</a>>

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionAndCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories">BudgetsBudgetFilterExpressionAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionAndDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions">BudgetsBudgetFilterExpressionAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.not"></a>

```java
public BudgetsBudgetFilterExpressionAndNot getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot">BudgetsBudgetFilterExpressionAndNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.or"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionAndOr> getOr();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr">BudgetsBudgetFilterExpressionAndOr</a>>

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionAndTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags">BudgetsBudgetFilterExpressionAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndAnd <a name="BudgetsBudgetFilterExpressionAndAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndAnd;

BudgetsBudgetFilterExpressionAndAnd.builder()
//  .costCategories(BudgetsBudgetFilterExpressionAndAndCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionAndAndDimensions)
//  .tags(BudgetsBudgetFilterExpressionAndAndTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories">BudgetsBudgetFilterExpressionAndAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions">BudgetsBudgetFilterExpressionAndAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags">BudgetsBudgetFilterExpressionAndAndTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionAndAndCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories">BudgetsBudgetFilterExpressionAndAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionAndAndDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions">BudgetsBudgetFilterExpressionAndAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionAndAndTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags">BudgetsBudgetFilterExpressionAndAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndAndCostCategories <a name="BudgetsBudgetFilterExpressionAndAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndAndCostCategories;

BudgetsBudgetFilterExpressionAndAndCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndAndDimensions <a name="BudgetsBudgetFilterExpressionAndAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndAndDimensions;

BudgetsBudgetFilterExpressionAndAndDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndAndTags <a name="BudgetsBudgetFilterExpressionAndAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndAndTags;

BudgetsBudgetFilterExpressionAndAndTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndCostCategories <a name="BudgetsBudgetFilterExpressionAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndCostCategories;

BudgetsBudgetFilterExpressionAndCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndDimensions <a name="BudgetsBudgetFilterExpressionAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndDimensions;

BudgetsBudgetFilterExpressionAndDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndNot <a name="BudgetsBudgetFilterExpressionAndNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndNot;

BudgetsBudgetFilterExpressionAndNot.builder()
//  .costCategories(BudgetsBudgetFilterExpressionAndNotCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionAndNotDimensions)
//  .tags(BudgetsBudgetFilterExpressionAndNotTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories">BudgetsBudgetFilterExpressionAndNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions">BudgetsBudgetFilterExpressionAndNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags">BudgetsBudgetFilterExpressionAndNotTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionAndNotCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories">BudgetsBudgetFilterExpressionAndNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionAndNotDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions">BudgetsBudgetFilterExpressionAndNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionAndNotTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags">BudgetsBudgetFilterExpressionAndNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndNotCostCategories <a name="BudgetsBudgetFilterExpressionAndNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndNotCostCategories;

BudgetsBudgetFilterExpressionAndNotCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndNotDimensions <a name="BudgetsBudgetFilterExpressionAndNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndNotDimensions;

BudgetsBudgetFilterExpressionAndNotDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndNotTags <a name="BudgetsBudgetFilterExpressionAndNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndNotTags;

BudgetsBudgetFilterExpressionAndNotTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndOr <a name="BudgetsBudgetFilterExpressionAndOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndOr;

BudgetsBudgetFilterExpressionAndOr.builder()
//  .costCategories(BudgetsBudgetFilterExpressionAndOrCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionAndOrDimensions)
//  .tags(BudgetsBudgetFilterExpressionAndOrTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories">BudgetsBudgetFilterExpressionAndOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions">BudgetsBudgetFilterExpressionAndOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags">BudgetsBudgetFilterExpressionAndOrTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionAndOrCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories">BudgetsBudgetFilterExpressionAndOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionAndOrDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions">BudgetsBudgetFilterExpressionAndOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionAndOrTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags">BudgetsBudgetFilterExpressionAndOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndOrCostCategories <a name="BudgetsBudgetFilterExpressionAndOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndOrCostCategories;

BudgetsBudgetFilterExpressionAndOrCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndOrDimensions <a name="BudgetsBudgetFilterExpressionAndOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndOrDimensions;

BudgetsBudgetFilterExpressionAndOrDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndOrTags <a name="BudgetsBudgetFilterExpressionAndOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndOrTags;

BudgetsBudgetFilterExpressionAndOrTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndTags <a name="BudgetsBudgetFilterExpressionAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionAndTags;

BudgetsBudgetFilterExpressionAndTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionCostCategories <a name="BudgetsBudgetFilterExpressionCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionCostCategories;

BudgetsBudgetFilterExpressionCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionDimensions <a name="BudgetsBudgetFilterExpressionDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionDimensions;

BudgetsBudgetFilterExpressionDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNot <a name="BudgetsBudgetFilterExpressionNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNot;

BudgetsBudgetFilterExpressionNot.builder()
//  .and(IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotAnd>)
//  .costCategories(BudgetsBudgetFilterExpressionNotCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionNotDimensions)
//  .not(BudgetsBudgetFilterExpressionNotNot)
//  .or(IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotOr>)
//  .tags(BudgetsBudgetFilterExpressionNotTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.and">and</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>></code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.or">or</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>></code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.and"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotAnd> getAnd();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>>

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionNotCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionNotDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.not"></a>

```java
public BudgetsBudgetFilterExpressionNotNot getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.or"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotOr> getOr();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>>

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionNotTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotAnd <a name="BudgetsBudgetFilterExpressionNotAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotAnd;

BudgetsBudgetFilterExpressionNotAnd.builder()
//  .costCategories(BudgetsBudgetFilterExpressionNotAndCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionNotAndDimensions)
//  .tags(BudgetsBudgetFilterExpressionNotAndTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories">BudgetsBudgetFilterExpressionNotAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions">BudgetsBudgetFilterExpressionNotAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags">BudgetsBudgetFilterExpressionNotAndTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionNotAndCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories">BudgetsBudgetFilterExpressionNotAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionNotAndDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions">BudgetsBudgetFilterExpressionNotAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionNotAndTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags">BudgetsBudgetFilterExpressionNotAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotAndCostCategories <a name="BudgetsBudgetFilterExpressionNotAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotAndCostCategories;

BudgetsBudgetFilterExpressionNotAndCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotAndDimensions <a name="BudgetsBudgetFilterExpressionNotAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotAndDimensions;

BudgetsBudgetFilterExpressionNotAndDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotAndTags <a name="BudgetsBudgetFilterExpressionNotAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotAndTags;

BudgetsBudgetFilterExpressionNotAndTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotCostCategories <a name="BudgetsBudgetFilterExpressionNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotCostCategories;

BudgetsBudgetFilterExpressionNotCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotDimensions <a name="BudgetsBudgetFilterExpressionNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotDimensions;

BudgetsBudgetFilterExpressionNotDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotNot <a name="BudgetsBudgetFilterExpressionNotNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotNot;

BudgetsBudgetFilterExpressionNotNot.builder()
//  .costCategories(BudgetsBudgetFilterExpressionNotNotCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionNotNotDimensions)
//  .tags(BudgetsBudgetFilterExpressionNotNotTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionNotNotCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionNotNotDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionNotNotTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotNotCostCategories <a name="BudgetsBudgetFilterExpressionNotNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotNotCostCategories;

BudgetsBudgetFilterExpressionNotNotCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotNotDimensions <a name="BudgetsBudgetFilterExpressionNotNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotNotDimensions;

BudgetsBudgetFilterExpressionNotNotDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotNotTags <a name="BudgetsBudgetFilterExpressionNotNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotNotTags;

BudgetsBudgetFilterExpressionNotNotTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotOr <a name="BudgetsBudgetFilterExpressionNotOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotOr;

BudgetsBudgetFilterExpressionNotOr.builder()
//  .costCategories(BudgetsBudgetFilterExpressionNotOrCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionNotOrDimensions)
//  .tags(BudgetsBudgetFilterExpressionNotOrTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories">BudgetsBudgetFilterExpressionNotOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions">BudgetsBudgetFilterExpressionNotOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags">BudgetsBudgetFilterExpressionNotOrTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionNotOrCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories">BudgetsBudgetFilterExpressionNotOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionNotOrDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions">BudgetsBudgetFilterExpressionNotOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionNotOrTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags">BudgetsBudgetFilterExpressionNotOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotOrCostCategories <a name="BudgetsBudgetFilterExpressionNotOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotOrCostCategories;

BudgetsBudgetFilterExpressionNotOrCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotOrDimensions <a name="BudgetsBudgetFilterExpressionNotOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotOrDimensions;

BudgetsBudgetFilterExpressionNotOrDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotOrTags <a name="BudgetsBudgetFilterExpressionNotOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotOrTags;

BudgetsBudgetFilterExpressionNotOrTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotTags <a name="BudgetsBudgetFilterExpressionNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotTags;

BudgetsBudgetFilterExpressionNotTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOr <a name="BudgetsBudgetFilterExpressionOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOr;

BudgetsBudgetFilterExpressionOr.builder()
//  .and(IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrAnd>)
//  .costCategories(BudgetsBudgetFilterExpressionOrCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionOrDimensions)
//  .not(BudgetsBudgetFilterExpressionOrNot)
//  .or(IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrOr>)
//  .tags(BudgetsBudgetFilterExpressionOrTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.and">and</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>></code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.or">or</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>></code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a></code> | tags block. |

---

##### `and`<sup>Optional</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.and"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrAnd> getAnd();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>>

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionOrCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionOrDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `not`<sup>Optional</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.not"></a>

```java
public BudgetsBudgetFilterExpressionOrNot getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `or`<sup>Optional</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.or"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrOr> getOr();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>>

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionOrTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrAnd <a name="BudgetsBudgetFilterExpressionOrAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrAnd;

BudgetsBudgetFilterExpressionOrAnd.builder()
//  .costCategories(BudgetsBudgetFilterExpressionOrAndCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionOrAndDimensions)
//  .tags(BudgetsBudgetFilterExpressionOrAndTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories">BudgetsBudgetFilterExpressionOrAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions">BudgetsBudgetFilterExpressionOrAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags">BudgetsBudgetFilterExpressionOrAndTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionOrAndCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories">BudgetsBudgetFilterExpressionOrAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionOrAndDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions">BudgetsBudgetFilterExpressionOrAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionOrAndTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags">BudgetsBudgetFilterExpressionOrAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrAndCostCategories <a name="BudgetsBudgetFilterExpressionOrAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrAndCostCategories;

BudgetsBudgetFilterExpressionOrAndCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrAndDimensions <a name="BudgetsBudgetFilterExpressionOrAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrAndDimensions;

BudgetsBudgetFilterExpressionOrAndDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrAndTags <a name="BudgetsBudgetFilterExpressionOrAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrAndTags;

BudgetsBudgetFilterExpressionOrAndTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrCostCategories <a name="BudgetsBudgetFilterExpressionOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrCostCategories;

BudgetsBudgetFilterExpressionOrCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrDimensions <a name="BudgetsBudgetFilterExpressionOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrDimensions;

BudgetsBudgetFilterExpressionOrDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrNot <a name="BudgetsBudgetFilterExpressionOrNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrNot;

BudgetsBudgetFilterExpressionOrNot.builder()
//  .costCategories(BudgetsBudgetFilterExpressionOrNotCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionOrNotDimensions)
//  .tags(BudgetsBudgetFilterExpressionOrNotTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionOrNotCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionOrNotDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionOrNotTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrNotCostCategories <a name="BudgetsBudgetFilterExpressionOrNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrNotCostCategories;

BudgetsBudgetFilterExpressionOrNotCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrNotDimensions <a name="BudgetsBudgetFilterExpressionOrNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrNotDimensions;

BudgetsBudgetFilterExpressionOrNotDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrNotTags <a name="BudgetsBudgetFilterExpressionOrNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrNotTags;

BudgetsBudgetFilterExpressionOrNotTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrOr <a name="BudgetsBudgetFilterExpressionOrOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOr;

BudgetsBudgetFilterExpressionOrOr.builder()
//  .costCategories(BudgetsBudgetFilterExpressionOrOrCostCategories)
//  .dimensions(BudgetsBudgetFilterExpressionOrOrDimensions)
//  .tags(BudgetsBudgetFilterExpressionOrOrTags)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a></code> | tags block. |

---

##### `costCategories`<sup>Optional</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionOrOrCostCategories getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `dimensions`<sup>Optional</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionOrOrDimensions getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionOrOrTags getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrOrCostCategories <a name="BudgetsBudgetFilterExpressionOrOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOrCostCategories;

BudgetsBudgetFilterExpressionOrOrCostCategories.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrOrDimensions <a name="BudgetsBudgetFilterExpressionOrOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOrDimensions;

BudgetsBudgetFilterExpressionOrOrDimensions.builder()
    .key(java.lang.String)
    .values(java.util.List<java.lang.String>)
//  .matchOptions(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrOrTags <a name="BudgetsBudgetFilterExpressionOrOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOrTags;

BudgetsBudgetFilterExpressionOrOrTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrTags <a name="BudgetsBudgetFilterExpressionOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrTags;

BudgetsBudgetFilterExpressionOrTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionTags <a name="BudgetsBudgetFilterExpressionTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionTags;

BudgetsBudgetFilterExpressionTags.builder()
//  .key(java.lang.String)
//  .matchOptions(java.util.List<java.lang.String>)
//  .values(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.key">key</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `key`<sup>Optional</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `matchOptions`<sup>Optional</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `values`<sup>Optional</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetNotification <a name="BudgetsBudgetNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetNotification;

BudgetsBudgetNotification.builder()
    .comparisonOperator(java.lang.String)
    .notificationType(java.lang.String)
    .threshold(java.lang.Number)
    .thresholdType(java.lang.String)
//  .subscriberEmailAddresses(java.util.List<java.lang.String>)
//  .subscriberSnsTopicArns(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.comparisonOperator">comparisonOperator</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator \| BudgetsBudget#comparison_operator}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.notificationType">notificationType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type \| BudgetsBudget#notification_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.threshold">threshold</a></code> | <code>java.lang.Number</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold \| BudgetsBudget#threshold}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.thresholdType">thresholdType</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type \| BudgetsBudget#threshold_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberEmailAddresses">subscriberEmailAddresses</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses \| BudgetsBudget#subscriber_email_addresses}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberSnsTopicArns">subscriberSnsTopicArns</a></code> | <code>java.util.List<java.lang.String></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns \| BudgetsBudget#subscriber_sns_topic_arns}. |

---

##### `comparisonOperator`<sup>Required</sup> <a name="comparisonOperator" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.comparisonOperator"></a>

```java
public java.lang.String getComparisonOperator();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator | BudgetsBudget#comparison_operator}.

---

##### `notificationType`<sup>Required</sup> <a name="notificationType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.notificationType"></a>

```java
public java.lang.String getNotificationType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type | BudgetsBudget#notification_type}.

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.threshold"></a>

```java
public java.lang.Number getThreshold();
```

- *Type:* java.lang.Number

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold | BudgetsBudget#threshold}.

---

##### `thresholdType`<sup>Required</sup> <a name="thresholdType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.thresholdType"></a>

```java
public java.lang.String getThresholdType();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type | BudgetsBudget#threshold_type}.

---

##### `subscriberEmailAddresses`<sup>Optional</sup> <a name="subscriberEmailAddresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberEmailAddresses"></a>

```java
public java.util.List<java.lang.String> getSubscriberEmailAddresses();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses | BudgetsBudget#subscriber_email_addresses}.

---

##### `subscriberSnsTopicArns`<sup>Optional</sup> <a name="subscriberSnsTopicArns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberSnsTopicArns"></a>

```java
public java.util.List<java.lang.String> getSubscriberSnsTopicArns();
```

- *Type:* java.util.List<java.lang.String>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns | BudgetsBudget#subscriber_sns_topic_arns}.

---

### BudgetsBudgetPlannedLimit <a name="BudgetsBudgetPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetPlannedLimit;

BudgetsBudgetPlannedLimit.builder()
    .amount(java.lang.String)
    .startTime(java.lang.String)
    .unit(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.amount">amount</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount \| BudgetsBudget#amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.startTime">startTime</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time \| BudgetsBudget#start_time}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.unit">unit</a></code> | <code>java.lang.String</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit \| BudgetsBudget#unit}. |

---

##### `amount`<sup>Required</sup> <a name="amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.amount"></a>

```java
public java.lang.String getAmount();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount | BudgetsBudget#amount}.

---

##### `startTime`<sup>Required</sup> <a name="startTime" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.startTime"></a>

```java
public java.lang.String getStartTime();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time | BudgetsBudget#start_time}.

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit | BudgetsBudget#unit}.

---

## Classes <a name="Classes" id="Classes"></a>

### BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference <a name="BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference;

new BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.lookbackAvailablePeriods">lookbackAvailablePeriods</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriodInput">budgetAdjustmentPeriodInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriod">budgetAdjustmentPeriod</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `lookbackAvailablePeriods`<sup>Required</sup> <a name="lookbackAvailablePeriods" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.lookbackAvailablePeriods"></a>

```java
public java.lang.Number getLookbackAvailablePeriods();
```

- *Type:* java.lang.Number

---

##### `budgetAdjustmentPeriodInput`<sup>Optional</sup> <a name="budgetAdjustmentPeriodInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriodInput"></a>

```java
public java.lang.Number getBudgetAdjustmentPeriodInput();
```

- *Type:* java.lang.Number

---

##### `budgetAdjustmentPeriod`<sup>Required</sup> <a name="budgetAdjustmentPeriod" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriod"></a>

```java
public java.lang.Number getBudgetAdjustmentPeriod();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetAutoAdjustDataHistoricalOptions getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---


### BudgetsBudgetAutoAdjustDataOutputReference <a name="BudgetsBudgetAutoAdjustDataOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetAutoAdjustDataOutputReference;

new BudgetsBudgetAutoAdjustDataOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions">putHistoricalOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resetHistoricalOptions">resetHistoricalOptions</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putHistoricalOptions` <a name="putHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions"></a>

```java
public void putHistoricalOptions(BudgetsBudgetAutoAdjustDataHistoricalOptions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---

##### `resetHistoricalOptions` <a name="resetHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resetHistoricalOptions"></a>

```java
public void resetHistoricalOptions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptions">historicalOptions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference">BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.lastAutoAdjustTime">lastAutoAdjustTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustTypeInput">autoAdjustTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptionsInput">historicalOptionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustType">autoAdjustType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `historicalOptions`<sup>Required</sup> <a name="historicalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptions"></a>

```java
public BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference getHistoricalOptions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference">BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference</a>

---

##### `lastAutoAdjustTime`<sup>Required</sup> <a name="lastAutoAdjustTime" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.lastAutoAdjustTime"></a>

```java
public java.lang.String getLastAutoAdjustTime();
```

- *Type:* java.lang.String

---

##### `autoAdjustTypeInput`<sup>Optional</sup> <a name="autoAdjustTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustTypeInput"></a>

```java
public java.lang.String getAutoAdjustTypeInput();
```

- *Type:* java.lang.String

---

##### `historicalOptionsInput`<sup>Optional</sup> <a name="historicalOptionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptionsInput"></a>

```java
public BudgetsBudgetAutoAdjustDataHistoricalOptions getHistoricalOptionsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---

##### `autoAdjustType`<sup>Required</sup> <a name="autoAdjustType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustType"></a>

```java
public java.lang.String getAutoAdjustType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetAutoAdjustData getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---


### BudgetsBudgetCostFilterList <a name="BudgetsBudgetCostFilterList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetCostFilterList;

new BudgetsBudgetCostFilterList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get"></a>

```java
public BudgetsBudgetCostFilterOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.internalValue"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetCostFilter> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>>

---


### BudgetsBudgetCostFilterOutputReference <a name="BudgetsBudgetCostFilterOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetCostFilterOutputReference;

new BudgetsBudgetCostFilterOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.valuesInput">valuesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.valuesInput"></a>

```java
public java.util.List<java.lang.String> getValuesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.internalValue"></a>

```java
public IResolvable|BudgetsBudgetCostFilter getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>

---


### BudgetsBudgetCostTypesOutputReference <a name="BudgetsBudgetCostTypesOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetCostTypesOutputReference;

new BudgetsBudgetCostTypesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeCredit">resetIncludeCredit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeDiscount">resetIncludeDiscount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeOtherSubscription">resetIncludeOtherSubscription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRecurring">resetIncludeRecurring</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRefund">resetIncludeRefund</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSubscription">resetIncludeSubscription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSupport">resetIncludeSupport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeTax">resetIncludeTax</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeUpfront">resetIncludeUpfront</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseAmortized">resetUseAmortized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseBlended">resetUseBlended</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIncludeCredit` <a name="resetIncludeCredit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeCredit"></a>

```java
public void resetIncludeCredit()
```

##### `resetIncludeDiscount` <a name="resetIncludeDiscount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeDiscount"></a>

```java
public void resetIncludeDiscount()
```

##### `resetIncludeOtherSubscription` <a name="resetIncludeOtherSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeOtherSubscription"></a>

```java
public void resetIncludeOtherSubscription()
```

##### `resetIncludeRecurring` <a name="resetIncludeRecurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRecurring"></a>

```java
public void resetIncludeRecurring()
```

##### `resetIncludeRefund` <a name="resetIncludeRefund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRefund"></a>

```java
public void resetIncludeRefund()
```

##### `resetIncludeSubscription` <a name="resetIncludeSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSubscription"></a>

```java
public void resetIncludeSubscription()
```

##### `resetIncludeSupport` <a name="resetIncludeSupport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSupport"></a>

```java
public void resetIncludeSupport()
```

##### `resetIncludeTax` <a name="resetIncludeTax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeTax"></a>

```java
public void resetIncludeTax()
```

##### `resetIncludeUpfront` <a name="resetIncludeUpfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeUpfront"></a>

```java
public void resetIncludeUpfront()
```

##### `resetUseAmortized` <a name="resetUseAmortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseAmortized"></a>

```java
public void resetUseAmortized()
```

##### `resetUseBlended` <a name="resetUseBlended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseBlended"></a>

```java
public void resetUseBlended()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCreditInput">includeCreditInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscountInput">includeDiscountInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscriptionInput">includeOtherSubscriptionInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurringInput">includeRecurringInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefundInput">includeRefundInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscriptionInput">includeSubscriptionInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupportInput">includeSupportInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTaxInput">includeTaxInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfrontInput">includeUpfrontInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortizedInput">useAmortizedInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlendedInput">useBlendedInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCredit">includeCredit</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscount">includeDiscount</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscription">includeOtherSubscription</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurring">includeRecurring</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefund">includeRefund</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscription">includeSubscription</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupport">includeSupport</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTax">includeTax</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfront">includeUpfront</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortized">useAmortized</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlended">useBlended</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `includeCreditInput`<sup>Optional</sup> <a name="includeCreditInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCreditInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeCreditInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeDiscountInput`<sup>Optional</sup> <a name="includeDiscountInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscountInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeDiscountInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeOtherSubscriptionInput`<sup>Optional</sup> <a name="includeOtherSubscriptionInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscriptionInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeOtherSubscriptionInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeRecurringInput`<sup>Optional</sup> <a name="includeRecurringInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurringInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeRecurringInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeRefundInput`<sup>Optional</sup> <a name="includeRefundInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefundInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeRefundInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeSubscriptionInput`<sup>Optional</sup> <a name="includeSubscriptionInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscriptionInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeSubscriptionInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeSupportInput`<sup>Optional</sup> <a name="includeSupportInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupportInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeSupportInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeTaxInput`<sup>Optional</sup> <a name="includeTaxInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTaxInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeTaxInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeUpfrontInput`<sup>Optional</sup> <a name="includeUpfrontInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfrontInput"></a>

```java
public java.lang.Boolean|IResolvable getIncludeUpfrontInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `useAmortizedInput`<sup>Optional</sup> <a name="useAmortizedInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortizedInput"></a>

```java
public java.lang.Boolean|IResolvable getUseAmortizedInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `useBlendedInput`<sup>Optional</sup> <a name="useBlendedInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlendedInput"></a>

```java
public java.lang.Boolean|IResolvable getUseBlendedInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeCredit`<sup>Required</sup> <a name="includeCredit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCredit"></a>

```java
public java.lang.Boolean|IResolvable getIncludeCredit();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeDiscount`<sup>Required</sup> <a name="includeDiscount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscount"></a>

```java
public java.lang.Boolean|IResolvable getIncludeDiscount();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeOtherSubscription`<sup>Required</sup> <a name="includeOtherSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscription"></a>

```java
public java.lang.Boolean|IResolvable getIncludeOtherSubscription();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeRecurring`<sup>Required</sup> <a name="includeRecurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurring"></a>

```java
public java.lang.Boolean|IResolvable getIncludeRecurring();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeRefund`<sup>Required</sup> <a name="includeRefund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefund"></a>

```java
public java.lang.Boolean|IResolvable getIncludeRefund();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeSubscription`<sup>Required</sup> <a name="includeSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscription"></a>

```java
public java.lang.Boolean|IResolvable getIncludeSubscription();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeSupport`<sup>Required</sup> <a name="includeSupport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupport"></a>

```java
public java.lang.Boolean|IResolvable getIncludeSupport();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeTax`<sup>Required</sup> <a name="includeTax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTax"></a>

```java
public java.lang.Boolean|IResolvable getIncludeTax();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `includeUpfront`<sup>Required</sup> <a name="includeUpfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfront"></a>

```java
public java.lang.Boolean|IResolvable getIncludeUpfront();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `useAmortized`<sup>Required</sup> <a name="useAmortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortized"></a>

```java
public java.lang.Boolean|IResolvable getUseAmortized();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `useBlended`<sup>Required</sup> <a name="useBlended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlended"></a>

```java
public java.lang.Boolean|IResolvable getUseBlended();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetCostTypes getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---


### BudgetsBudgetFilterExpressionDimensionsOutputReference <a name="BudgetsBudgetFilterExpressionDimensionsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionDimensionsOutputReference;

new BudgetsBudgetFilterExpressionDimensionsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resetMatchOptions">resetMatchOptions</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMatchOptions` <a name="resetMatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resetMatchOptions"></a>

```java
public void resetMatchOptions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptionsInput">matchOptionsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.valuesInput">valuesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `matchOptionsInput`<sup>Optional</sup> <a name="matchOptionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptionsInput"></a>

```java
public java.util.List<java.lang.String> getMatchOptionsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.valuesInput"></a>

```java
public java.util.List<java.lang.String> getValuesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `matchOptions`<sup>Required</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetFilterExpressionDimensions getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---


### BudgetsBudgetFilterExpressionNotOutputReference <a name="BudgetsBudgetFilterExpressionNotOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionNotOutputReference;

new BudgetsBudgetFilterExpressionNotOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd">putAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories">putCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions">putDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot">putNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr">putOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetAnd">resetAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetCostCategories">resetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetDimensions">resetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetNot">resetNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetOr">resetOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetTags">resetTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAnd` <a name="putAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd"></a>

```java
public void putAnd(IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotAnd> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>>

---

##### `putCostCategories` <a name="putCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories"></a>

```java
public void putCostCategories(BudgetsBudgetFilterExpressionNotCostCategories value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

---

##### `putDimensions` <a name="putDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions"></a>

```java
public void putDimensions(BudgetsBudgetFilterExpressionNotDimensions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

---

##### `putNot` <a name="putNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot"></a>

```java
public void putNot(BudgetsBudgetFilterExpressionNotNot value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

---

##### `putOr` <a name="putOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr"></a>

```java
public void putOr(IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotOr> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags"></a>

```java
public void putTags(BudgetsBudgetFilterExpressionNotTags value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

---

##### `resetAnd` <a name="resetAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetAnd"></a>

```java
public void resetAnd()
```

##### `resetCostCategories` <a name="resetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetCostCategories"></a>

```java
public void resetCostCategories()
```

##### `resetDimensions` <a name="resetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetDimensions"></a>

```java
public void resetDimensions()
```

##### `resetNot` <a name="resetNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetNot"></a>

```java
public void resetNot()
```

##### `resetOr` <a name="resetOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetOr"></a>

```java
public void resetOr()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetTags"></a>

```java
public void resetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.and">and</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.or">or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.andInput">andInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategoriesInput">costCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensionsInput">dimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.notInput">notInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.orInput">orInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tagsInput">tagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `and`<sup>Required</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.and"></a>

```java
public BudgetsBudgetFilterExpressionOrOrList getAnd();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `costCategories`<sup>Required</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionDimensionsOutputReference getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `not`<sup>Required</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.not"></a>

```java
public BudgetsBudgetFilterExpressionOrNotOutputReference getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a>

---

##### `or`<sup>Required</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.or"></a>

```java
public BudgetsBudgetFilterExpressionOrOrList getOr();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `andInput`<sup>Optional</sup> <a name="andInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.andInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotAnd> getAndInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>>

---

##### `costCategoriesInput`<sup>Optional</sup> <a name="costCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategoriesInput"></a>

```java
public BudgetsBudgetFilterExpressionNotCostCategories getCostCategoriesInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

---

##### `dimensionsInput`<sup>Optional</sup> <a name="dimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensionsInput"></a>

```java
public BudgetsBudgetFilterExpressionNotDimensions getDimensionsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

---

##### `notInput`<sup>Optional</sup> <a name="notInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.notInput"></a>

```java
public BudgetsBudgetFilterExpressionNotNot getNotInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

---

##### `orInput`<sup>Optional</sup> <a name="orInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.orInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionNotOr> getOrInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tagsInput"></a>

```java
public BudgetsBudgetFilterExpressionNotTags getTagsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetFilterExpressionNot getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---


### BudgetsBudgetFilterExpressionOrList <a name="BudgetsBudgetFilterExpressionOrList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrList;

new BudgetsBudgetFilterExpressionOrList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get"></a>

```java
public BudgetsBudgetFilterExpressionOrOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.internalValue"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOr> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>>

---


### BudgetsBudgetFilterExpressionOrNotOutputReference <a name="BudgetsBudgetFilterExpressionOrNotOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrNotOutputReference;

new BudgetsBudgetFilterExpressionOrNotOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories">putCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions">putDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetCostCategories">resetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetDimensions">resetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetTags">resetTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCostCategories` <a name="putCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories"></a>

```java
public void putCostCategories(BudgetsBudgetFilterExpressionOrNotCostCategories value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

---

##### `putDimensions` <a name="putDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions"></a>

```java
public void putDimensions(BudgetsBudgetFilterExpressionOrNotDimensions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags"></a>

```java
public void putTags(BudgetsBudgetFilterExpressionOrNotTags value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

---

##### `resetCostCategories` <a name="resetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetCostCategories"></a>

```java
public void resetCostCategories()
```

##### `resetDimensions` <a name="resetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetDimensions"></a>

```java
public void resetDimensions()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetTags"></a>

```java
public void resetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategoriesInput">costCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensionsInput">dimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tagsInput">tagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `costCategories`<sup>Required</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionDimensionsOutputReference getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `costCategoriesInput`<sup>Optional</sup> <a name="costCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategoriesInput"></a>

```java
public BudgetsBudgetFilterExpressionOrNotCostCategories getCostCategoriesInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

---

##### `dimensionsInput`<sup>Optional</sup> <a name="dimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensionsInput"></a>

```java
public BudgetsBudgetFilterExpressionOrNotDimensions getDimensionsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tagsInput"></a>

```java
public BudgetsBudgetFilterExpressionOrNotTags getTagsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetFilterExpressionOrNot getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---


### BudgetsBudgetFilterExpressionOrOrList <a name="BudgetsBudgetFilterExpressionOrOrList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOrList;

new BudgetsBudgetFilterExpressionOrOrList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get"></a>

```java
public BudgetsBudgetFilterExpressionOrOrOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.internalValue"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrOr> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>>

---


### BudgetsBudgetFilterExpressionOrOrOutputReference <a name="BudgetsBudgetFilterExpressionOrOrOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOrOutputReference;

new BudgetsBudgetFilterExpressionOrOrOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories">putCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions">putDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetCostCategories">resetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetDimensions">resetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetTags">resetTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCostCategories` <a name="putCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories"></a>

```java
public void putCostCategories(BudgetsBudgetFilterExpressionOrOrCostCategories value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

---

##### `putDimensions` <a name="putDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions"></a>

```java
public void putDimensions(BudgetsBudgetFilterExpressionOrOrDimensions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags"></a>

```java
public void putTags(BudgetsBudgetFilterExpressionOrOrTags value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

---

##### `resetCostCategories` <a name="resetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetCostCategories"></a>

```java
public void resetCostCategories()
```

##### `resetDimensions` <a name="resetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetDimensions"></a>

```java
public void resetDimensions()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetTags"></a>

```java
public void resetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategoriesInput">costCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensionsInput">dimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tagsInput">tagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `costCategories`<sup>Required</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionDimensionsOutputReference getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `costCategoriesInput`<sup>Optional</sup> <a name="costCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategoriesInput"></a>

```java
public BudgetsBudgetFilterExpressionOrOrCostCategories getCostCategoriesInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

---

##### `dimensionsInput`<sup>Optional</sup> <a name="dimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensionsInput"></a>

```java
public BudgetsBudgetFilterExpressionOrOrDimensions getDimensionsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tagsInput"></a>

```java
public BudgetsBudgetFilterExpressionOrOrTags getTagsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.internalValue"></a>

```java
public IResolvable|BudgetsBudgetFilterExpressionOrOr getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>

---


### BudgetsBudgetFilterExpressionOrOutputReference <a name="BudgetsBudgetFilterExpressionOrOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOrOutputReference;

new BudgetsBudgetFilterExpressionOrOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd">putAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories">putCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions">putDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot">putNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr">putOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetAnd">resetAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetCostCategories">resetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetDimensions">resetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetNot">resetNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetOr">resetOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetTags">resetTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAnd` <a name="putAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd"></a>

```java
public void putAnd(IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrAnd> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>>

---

##### `putCostCategories` <a name="putCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories"></a>

```java
public void putCostCategories(BudgetsBudgetFilterExpressionOrCostCategories value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

---

##### `putDimensions` <a name="putDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions"></a>

```java
public void putDimensions(BudgetsBudgetFilterExpressionOrDimensions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

---

##### `putNot` <a name="putNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot"></a>

```java
public void putNot(BudgetsBudgetFilterExpressionOrNot value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---

##### `putOr` <a name="putOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr"></a>

```java
public void putOr(IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrOr> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags"></a>

```java
public void putTags(BudgetsBudgetFilterExpressionOrTags value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

---

##### `resetAnd` <a name="resetAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetAnd"></a>

```java
public void resetAnd()
```

##### `resetCostCategories` <a name="resetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetCostCategories"></a>

```java
public void resetCostCategories()
```

##### `resetDimensions` <a name="resetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetDimensions"></a>

```java
public void resetDimensions()
```

##### `resetNot` <a name="resetNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetNot"></a>

```java
public void resetNot()
```

##### `resetOr` <a name="resetOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetOr"></a>

```java
public void resetOr()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetTags"></a>

```java
public void resetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.and">and</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.or">or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.andInput">andInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategoriesInput">costCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensionsInput">dimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.notInput">notInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.orInput">orInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tagsInput">tagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `and`<sup>Required</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.and"></a>

```java
public BudgetsBudgetFilterExpressionOrOrList getAnd();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `costCategories`<sup>Required</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionDimensionsOutputReference getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `not`<sup>Required</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.not"></a>

```java
public BudgetsBudgetFilterExpressionOrNotOutputReference getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a>

---

##### `or`<sup>Required</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.or"></a>

```java
public BudgetsBudgetFilterExpressionOrOrList getOr();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `andInput`<sup>Optional</sup> <a name="andInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.andInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrAnd> getAndInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>>

---

##### `costCategoriesInput`<sup>Optional</sup> <a name="costCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategoriesInput"></a>

```java
public BudgetsBudgetFilterExpressionOrCostCategories getCostCategoriesInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

---

##### `dimensionsInput`<sup>Optional</sup> <a name="dimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensionsInput"></a>

```java
public BudgetsBudgetFilterExpressionOrDimensions getDimensionsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

---

##### `notInput`<sup>Optional</sup> <a name="notInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.notInput"></a>

```java
public BudgetsBudgetFilterExpressionOrNot getNotInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---

##### `orInput`<sup>Optional</sup> <a name="orInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.orInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOrOr> getOrInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tagsInput"></a>

```java
public BudgetsBudgetFilterExpressionOrTags getTagsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.internalValue"></a>

```java
public IResolvable|BudgetsBudgetFilterExpressionOr getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>

---


### BudgetsBudgetFilterExpressionOutputReference <a name="BudgetsBudgetFilterExpressionOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionOutputReference;

new BudgetsBudgetFilterExpressionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd">putAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories">putCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions">putDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot">putNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr">putOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags">putTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetAnd">resetAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetCostCategories">resetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetDimensions">resetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetNot">resetNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetOr">resetOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetTags">resetTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAnd` <a name="putAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd"></a>

```java
public void putAnd(IResolvable|java.util.List<BudgetsBudgetFilterExpressionAnd> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>>

---

##### `putCostCategories` <a name="putCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories"></a>

```java
public void putCostCategories(BudgetsBudgetFilterExpressionCostCategories value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

---

##### `putDimensions` <a name="putDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions"></a>

```java
public void putDimensions(BudgetsBudgetFilterExpressionDimensions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---

##### `putNot` <a name="putNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot"></a>

```java
public void putNot(BudgetsBudgetFilterExpressionNot value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---

##### `putOr` <a name="putOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr"></a>

```java
public void putOr(IResolvable|java.util.List<BudgetsBudgetFilterExpressionOr> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>>

---

##### `putTags` <a name="putTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags"></a>

```java
public void putTags(BudgetsBudgetFilterExpressionTags value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---

##### `resetAnd` <a name="resetAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetAnd"></a>

```java
public void resetAnd()
```

##### `resetCostCategories` <a name="resetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetCostCategories"></a>

```java
public void resetCostCategories()
```

##### `resetDimensions` <a name="resetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetDimensions"></a>

```java
public void resetDimensions()
```

##### `resetNot` <a name="resetNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetNot"></a>

```java
public void resetNot()
```

##### `resetOr` <a name="resetOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetOr"></a>

```java
public void resetOr()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetTags"></a>

```java
public void resetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.and">and</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategories">costCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensions">dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.not">not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference">BudgetsBudgetFilterExpressionNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.or">or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tags">tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.andInput">andInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategoriesInput">costCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensionsInput">dimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.notInput">notInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.orInput">orInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tagsInput">tagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `and`<sup>Required</sup> <a name="and" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.and"></a>

```java
public BudgetsBudgetFilterExpressionOrList getAnd();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a>

---

##### `costCategories`<sup>Required</sup> <a name="costCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategories"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getCostCategories();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `dimensions`<sup>Required</sup> <a name="dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensions"></a>

```java
public BudgetsBudgetFilterExpressionDimensionsOutputReference getDimensions();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `not`<sup>Required</sup> <a name="not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.not"></a>

```java
public BudgetsBudgetFilterExpressionNotOutputReference getNot();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference">BudgetsBudgetFilterExpressionNotOutputReference</a>

---

##### `or`<sup>Required</sup> <a name="or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.or"></a>

```java
public BudgetsBudgetFilterExpressionOrList getOr();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a>

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tags"></a>

```java
public BudgetsBudgetFilterExpressionTagsOutputReference getTags();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `andInput`<sup>Optional</sup> <a name="andInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.andInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionAnd> getAndInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>>

---

##### `costCategoriesInput`<sup>Optional</sup> <a name="costCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategoriesInput"></a>

```java
public BudgetsBudgetFilterExpressionCostCategories getCostCategoriesInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

---

##### `dimensionsInput`<sup>Optional</sup> <a name="dimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensionsInput"></a>

```java
public BudgetsBudgetFilterExpressionDimensions getDimensionsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---

##### `notInput`<sup>Optional</sup> <a name="notInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.notInput"></a>

```java
public BudgetsBudgetFilterExpressionNot getNotInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---

##### `orInput`<sup>Optional</sup> <a name="orInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.orInput"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetFilterExpressionOr> getOrInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tagsInput"></a>

```java
public BudgetsBudgetFilterExpressionTags getTagsInput();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetFilterExpression getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---


### BudgetsBudgetFilterExpressionTagsOutputReference <a name="BudgetsBudgetFilterExpressionTagsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetFilterExpressionTagsOutputReference;

new BudgetsBudgetFilterExpressionTagsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetKey">resetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetMatchOptions">resetMatchOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetValues">resetValues</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetKey` <a name="resetKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetKey"></a>

```java
public void resetKey()
```

##### `resetMatchOptions` <a name="resetMatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetMatchOptions"></a>

```java
public void resetMatchOptions()
```

##### `resetValues` <a name="resetValues" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetValues"></a>

```java
public void resetValues()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.keyInput">keyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptionsInput">matchOptionsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.valuesInput">valuesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.key">key</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptions">matchOptions</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.keyInput"></a>

```java
public java.lang.String getKeyInput();
```

- *Type:* java.lang.String

---

##### `matchOptionsInput`<sup>Optional</sup> <a name="matchOptionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptionsInput"></a>

```java
public java.util.List<java.lang.String> getMatchOptionsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `valuesInput`<sup>Optional</sup> <a name="valuesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.valuesInput"></a>

```java
public java.util.List<java.lang.String> getValuesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.key"></a>

```java
public java.lang.String getKey();
```

- *Type:* java.lang.String

---

##### `matchOptions`<sup>Required</sup> <a name="matchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptions"></a>

```java
public java.util.List<java.lang.String> getMatchOptions();
```

- *Type:* java.util.List<java.lang.String>

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.internalValue"></a>

```java
public BudgetsBudgetFilterExpressionTags getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---


### BudgetsBudgetNotificationList <a name="BudgetsBudgetNotificationList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetNotificationList;

new BudgetsBudgetNotificationList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get"></a>

```java
public BudgetsBudgetNotificationOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.internalValue"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetNotification> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>>

---


### BudgetsBudgetNotificationOutputReference <a name="BudgetsBudgetNotificationOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetNotificationOutputReference;

new BudgetsBudgetNotificationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberEmailAddresses">resetSubscriberEmailAddresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberSnsTopicArns">resetSubscriberSnsTopicArns</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSubscriberEmailAddresses` <a name="resetSubscriberEmailAddresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberEmailAddresses"></a>

```java
public void resetSubscriberEmailAddresses()
```

##### `resetSubscriberSnsTopicArns` <a name="resetSubscriberSnsTopicArns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberSnsTopicArns"></a>

```java
public void resetSubscriberSnsTopicArns()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperatorInput">comparisonOperatorInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationTypeInput">notificationTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddressesInput">subscriberEmailAddressesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArnsInput">subscriberSnsTopicArnsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdInput">thresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdTypeInput">thresholdTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperator">comparisonOperator</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationType">notificationType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddresses">subscriberEmailAddresses</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArns">subscriberSnsTopicArns</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.threshold">threshold</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdType">thresholdType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `comparisonOperatorInput`<sup>Optional</sup> <a name="comparisonOperatorInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperatorInput"></a>

```java
public java.lang.String getComparisonOperatorInput();
```

- *Type:* java.lang.String

---

##### `notificationTypeInput`<sup>Optional</sup> <a name="notificationTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationTypeInput"></a>

```java
public java.lang.String getNotificationTypeInput();
```

- *Type:* java.lang.String

---

##### `subscriberEmailAddressesInput`<sup>Optional</sup> <a name="subscriberEmailAddressesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddressesInput"></a>

```java
public java.util.List<java.lang.String> getSubscriberEmailAddressesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `subscriberSnsTopicArnsInput`<sup>Optional</sup> <a name="subscriberSnsTopicArnsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArnsInput"></a>

```java
public java.util.List<java.lang.String> getSubscriberSnsTopicArnsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `thresholdInput`<sup>Optional</sup> <a name="thresholdInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdInput"></a>

```java
public java.lang.Number getThresholdInput();
```

- *Type:* java.lang.Number

---

##### `thresholdTypeInput`<sup>Optional</sup> <a name="thresholdTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdTypeInput"></a>

```java
public java.lang.String getThresholdTypeInput();
```

- *Type:* java.lang.String

---

##### `comparisonOperator`<sup>Required</sup> <a name="comparisonOperator" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperator"></a>

```java
public java.lang.String getComparisonOperator();
```

- *Type:* java.lang.String

---

##### `notificationType`<sup>Required</sup> <a name="notificationType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationType"></a>

```java
public java.lang.String getNotificationType();
```

- *Type:* java.lang.String

---

##### `subscriberEmailAddresses`<sup>Required</sup> <a name="subscriberEmailAddresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddresses"></a>

```java
public java.util.List<java.lang.String> getSubscriberEmailAddresses();
```

- *Type:* java.util.List<java.lang.String>

---

##### `subscriberSnsTopicArns`<sup>Required</sup> <a name="subscriberSnsTopicArns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArns"></a>

```java
public java.util.List<java.lang.String> getSubscriberSnsTopicArns();
```

- *Type:* java.util.List<java.lang.String>

---

##### `threshold`<sup>Required</sup> <a name="threshold" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.threshold"></a>

```java
public java.lang.Number getThreshold();
```

- *Type:* java.lang.Number

---

##### `thresholdType`<sup>Required</sup> <a name="thresholdType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdType"></a>

```java
public java.lang.String getThresholdType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.internalValue"></a>

```java
public IResolvable|BudgetsBudgetNotification getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>

---


### BudgetsBudgetPlannedLimitList <a name="BudgetsBudgetPlannedLimitList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetPlannedLimitList;

new BudgetsBudgetPlannedLimitList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get"></a>

```java
public BudgetsBudgetPlannedLimitOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.internalValue"></a>

```java
public IResolvable|java.util.List<BudgetsBudgetPlannedLimit> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>>

---


### BudgetsBudgetPlannedLimitOutputReference <a name="BudgetsBudgetPlannedLimitOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer"></a>

```java
import io.cdktn.providers.aws.budgets_budget.BudgetsBudgetPlannedLimitOutputReference;

new BudgetsBudgetPlannedLimitOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amountInput">amountInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTimeInput">startTimeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unitInput">unitInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amount">amount</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTime">startTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unit">unit</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `amountInput`<sup>Optional</sup> <a name="amountInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amountInput"></a>

```java
public java.lang.String getAmountInput();
```

- *Type:* java.lang.String

---

##### `startTimeInput`<sup>Optional</sup> <a name="startTimeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTimeInput"></a>

```java
public java.lang.String getStartTimeInput();
```

- *Type:* java.lang.String

---

##### `unitInput`<sup>Optional</sup> <a name="unitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unitInput"></a>

```java
public java.lang.String getUnitInput();
```

- *Type:* java.lang.String

---

##### `amount`<sup>Required</sup> <a name="amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amount"></a>

```java
public java.lang.String getAmount();
```

- *Type:* java.lang.String

---

##### `startTime`<sup>Required</sup> <a name="startTime" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTime"></a>

```java
public java.lang.String getStartTime();
```

- *Type:* java.lang.String

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unit"></a>

```java
public java.lang.String getUnit();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.internalValue"></a>

```java
public IResolvable|BudgetsBudgetPlannedLimit getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>

---



